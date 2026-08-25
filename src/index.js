#!/usr/bin/env node
'use strict';

require('dotenv').config({ quiet: true });

const OpenAI = require('openai');
const Anthropic = require('@anthropic-ai/sdk');
const { z } = require('zod');

const OPENAI_MODEL = process.env.OPENAI_MODEL || 'gpt-5.6-sol';
const ANTHROPIC_MODEL = process.env.ANTHROPIC_MODEL || 'claude-sonnet-5';

class OrchestratorError extends Error {}

const ExecutionSpecSchema = z.object({
  objective: z.string().min(1, 'objective must not be empty'),
  requirements: z
    .array(z.string().min(1))
    .min(1, 'requirements must contain at least one item'),
  constraints: z.array(z.string().min(1)),
  acceptanceCriteria: z
    .array(z.string().min(1))
    .min(1, 'acceptanceCriteria must contain at least one item'),
  implementationInstructions: z
    .array(z.string().min(1))
    .min(1, 'implementationInstructions must contain at least one item'),
});

function getObjective() {
  const objective = process.argv.slice(2).join(' ').trim();
  if (!objective) {
    throw new OrchestratorError(
      'No objective provided.\n\n' +
        'Usage:\n' +
        '  npm run orchestrate -- "Build a premium SABITX landing page"'
    );
  }
  return objective;
}

function getApiKeys() {
  const openaiKey = process.env.OPENAI_API_KEY;
  const anthropicKey = process.env.ANTHROPIC_API_KEY;
  const missing = [];
  if (!openaiKey) missing.push('OPENAI_API_KEY');
  if (!anthropicKey) missing.push('ANTHROPIC_API_KEY');
  if (missing.length) {
    throw new OrchestratorError(
      `Missing required API key(s) in .env: ${missing.join(', ')}.\n` +
        'Set them in the .env file at the project root before running the orchestrator.'
    );
  }
  return { openaiKey, anthropicKey };
}

const ARCHITECT_SYSTEM_PROMPT = `You are the ARCHITECT in a two-model orchestration pipeline.
Your job is to convert a plain-language objective into a structured execution specification.

Respond with ONLY a single JSON object (no markdown fences, no commentary) with exactly these keys:
- "objective": string — a clear restatement of the objective
- "requirements": string[] — concrete functional/technical requirements
- "constraints": string[] — limits, non-goals, or boundaries to respect
- "acceptanceCriteria": string[] — observable conditions that define "done"
- "implementationInstructions": string[] — ordered, concrete steps for an implementer to follow

Every array must contain at least one item. Do not include any keys other than the five listed.`;

async function callArchitect(client, objective) {
  let response;
  try {
    response = await client.chat.completions.create({
      model: OPENAI_MODEL,
      response_format: { type: 'json_object' },
      messages: [
        { role: 'system', content: ARCHITECT_SYSTEM_PROMPT },
        { role: 'user', content: `Objective: ${objective}` },
      ],
    });
  } catch (err) {
    throw new OrchestratorError(`OpenAI API request failed: ${err.message}`);
  }

  const raw = response.choices?.[0]?.message?.content;
  if (!raw) {
    throw new OrchestratorError('OpenAI returned an empty response.');
  }

  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch (err) {
    throw new OrchestratorError(
      `OpenAI response was not valid JSON: ${err.message}\n---raw response---\n${raw}`
    );
  }

  const result = ExecutionSpecSchema.safeParse(parsed);
  if (!result.success) {
    const issues = result.error.issues
      .map((issue) => `- ${issue.path.join('.') || '(root)'}: ${issue.message}`)
      .join('\n');
    throw new OrchestratorError(
      `OpenAI response failed schema validation:\n${issues}\n---raw response---\n${raw}`
    );
  }

  return result.data;
}

const OPERATOR_SYSTEM_PROMPT = `You are the OPERATOR PLANNER in a two-model orchestration pipeline.
You receive a validated execution specification produced by an architect model.

Your job is to produce a concrete, ordered implementation plan suitable for direct execution by Claude Code
(an AI coding agent operating in a real repository with a terminal, file system, and git).

The plan should:
- Reference concrete files, commands, or code-level actions where possible
- Be ordered as discrete, actionable steps
- Call out any open risks or ambiguities that a human should confirm before execution

Respond in plain text (markdown is fine). Do not respond with JSON.`;

async function callOperatorPlanner(client, spec) {
  let response;
  try {
    response = await client.messages.create({
      model: ANTHROPIC_MODEL,
      max_tokens: 2048,
      system: OPERATOR_SYSTEM_PROMPT,
      messages: [
        {
          role: 'user',
          content: `Execution specification:\n${JSON.stringify(spec, null, 2)}`,
        },
      ],
    });
  } catch (err) {
    throw new OrchestratorError(`Anthropic API request failed: ${err.message}`);
  }

  const text = (response.content || [])
    .filter((block) => block.type === 'text')
    .map((block) => block.text)
    .join('\n')
    .trim();

  if (!text) {
    throw new OrchestratorError('Anthropic returned an empty response.');
  }

  return text;
}

function printSection(title, body) {
  const divider = '='.repeat(title.length);
  console.log(`\n${title}\n${divider}\n`);
  console.log(body);
}

async function main() {
  const objective = getObjective();
  const { openaiKey, anthropicKey } = getApiKeys();

  const openai = new OpenAI({ apiKey: openaiKey });
  const anthropic = new Anthropic({ apiKey: anthropicKey });

  const spec = await callArchitect(openai, objective);
  printSection('ARCHITECT SPEC', JSON.stringify(spec, null, 2));

  const plan = await callOperatorPlanner(anthropic, spec);
  printSection('OPERATOR PLAN', plan);
}

main().catch((err) => {
  if (err instanceof OrchestratorError) {
    console.error(`\nError: ${err.message}\n`);
  } else {
    console.error('\nUnexpected error:\n', err);
  }
  process.exitCode = 1;
});
