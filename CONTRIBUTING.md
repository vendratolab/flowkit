# Contributing to FlowKit

Fork the project, create a branch, and open a pull request against `main`. Please share one focused change at a time. Submit material you have the right to release under the [MIT license](LICENSE).

## Add an AI skill

Create `skills/<lowercase-hyphenated-name>/SKILL.md`. The folder name and YAML name must match. Use a standalone Markdown file. Include a concrete example with fictional data and a way to check the output. This example shows the format.

```markdown
---
name: handoff-summary
description: Use when a teammate needs a short handoff from project notes.
license: MIT
metadata:
  title: Handoff summary
  category: Operations
  summary: Turn notes into decisions, next steps and open questions.
---

# Handoff summary

Separate decisions from proposals. Keep each next step beside its owner and source.

## Example

For “Rae will share the draft. We could publish Friday,” list one action for Rae and keep Friday tentative.

## Check

Compare each claimed decision and assignment with the source. Flag missing deadlines.
```

Use a unique name other than `all`. Keep the name under 65 characters, description under 1,025 and summary under 141. Common categories are Automation, Operations, Marketing, Media and Development. The build creates the preview, raw Markdown, individual ZIP, combined ZIP and JSON index.

## Add a node or workflow

- A node lives under `nodes/<app>/<action>/`. Copy the structure of a similar node. Give it a unique ID, matching app name and accurate metadata in `meta.json`. Include `node.json` for n8n. Include `make.json` or `buildship.json` only where available. List only formats you provide.
- A workflow needs a JSON file under `workflows/n8n/` or `workflows/make/` and a matching entry in `workflows.json`. Document prerequisites, sample input and the expected outcome.
- Remove tokens, account IDs, personal details, instance metadata, credential references, private URLs and live webhook targets. Use descriptive placeholders. Check every outbound action before testing.

## Verify

Install dependencies with `npm ci`, then run `npm test`. Inspect the page locally in desktop and phone layouts. Do not commit generated catalogs, ZIP files, dependencies or build output.

In your pull request, explain the task, provide test input and expected output, and list which agents or platforms you actually tested. Note any steps that require manual configuration.
