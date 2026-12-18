---
name: "huggingface-ml-skills"
description: "Use when a Hugging Face dataset or model needs reproducible evaluation. Return a run manifest with revisions, split, seed and metric."
display_name: "Hugging Face ML & Data Skills"
slug: "huggingface-ml-skills"
source_type: "official-vendor"
upstream_repo: "huggingface/skills"
install_cmd: "/plugin marketplace add huggingface/skills && /plugin install hf-cli@huggingface-skills"
highlights: "Official 11.4k+ star Hugging Face skills for Hub dataset SQL queries, model evaluations, TRL fine-tuning, and experiment tracking."
primary_role: "data-analyst"
roles: ["data-analyst", "backend-engineer", "cto", "product-manager"]
summary: "Query Hub datasets with SQL, run reproducible AI model evaluations, and manage fine-tuning pipelines cleanly."
use_cases:
  - "Benchmark open-weight models on custom business eval datasets before committing GPU spend"
  - "Query and profile large Hugging Face Hub datasets with SQL to validate training data quality"
  - "Compare latency, accuracy, and cost tradeoffs across candidate models for AI product features"
agents: ["claude-code", "cursor", "gemini-cli", "codex", "windsurf"]
inputs: ["evaluation dataset", "model candidate list", "accuracy & latency targets"]
risk_level: "shell-exec"
creator:
  name: "Hugging Face"
  github: "huggingface"
  x: "huggingface"
  source_url: "https://github.com/huggingface/skills"
tags: ["machine-learning", "huggingface", "evaluations", "datasets", "data-science"]
updated_at: "2026-12-13"
---

# Hugging Face ML & Data Skills

## Purpose

Return a run manifest with revisions, split, seed and metric. Withhold comparisons across overlapping train and test samples.

## When to Use
- When evaluating open-weight models or fine-tuned checkpoints against a golden business benchmark.
- When profiling, deduplicating, or SQL-querying public or private Hugging Face datasets before training.
- When Product and Engineering leaders need objective accuracy, latency, and inference-cost comparison tables.

## Instructions
1. **Define Evaluation Rubric & Golden Split**: Lock down held-out evaluation examples, scoring metrics (exact match, F1, rubric score, p95 latency), and strict train/eval leakage checks before running jobs.
2. **Profile Dataset Quality**: Inspect class balance, null rates, token-length distributions, license tags, and PII exposure across Hub datasets before ingesting into training or RAG pipelines.
3. **Run Reproducible Benchmark Harness**: Execute pinned model revisions (`revision` commit hash) with deterministic seeds and log hyperparameters, prompt templates, and hardware specs alongside outputs.
4. **Analyze Error Modes**: Group failures by category (hallucination, format violation, domain edge case, truncation) rather than reporting only a single aggregate score.
5. **Deliver Decision Table**: Present a side-by-side comparison of candidate models covering quality score, cost per 1M tokens, license compatibility, and production deployment readiness.

## Guardrails
- Always verify dataset and model licenses (Apache-2.0, MIT, Llama, gated commercial terms) before approving production use.
- Never upload customer PII or proprietary training splits to public Hugging Face repositories; enforce private visibility and token scoping.
- Never launch paid GPU training jobs without explicit cost estimates and user confirmation.

## Example Prompt
Use Hugging Face ML & Data Skills to design a reproducible evaluation harness comparing three open-weight classification models against `data/support-routing-eval.jsonl`, verifying license compatibility and outputting an accuracy-vs-cost decision matrix.
