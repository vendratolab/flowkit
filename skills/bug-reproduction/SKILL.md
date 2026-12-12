---
name: bug-reproduction
description: Convert a product bug report, screenshot or test log into minimal reproduction steps, a clear expected result and a regression check.
license: MIT
metadata:
  title: Bug reproduction
  category: Development
  summary: Narrow a bug report to repeatable steps and a regression check for the fix.
---

# Bug reproduction

Capture the reported symptom and the evidence for expected behavior. Use a test environment and synthetic records for any reproduction that changes data. Keep a proposed procedure distinct from a run you observed.

## Isolate the failure

1. Record the build, environment, permissions, starting state and input values. Include locale, timezone or viewport when relevant. Mark anything inferred from screenshots as provisional.
2. Write numbered steps from a known starting state. Give each step one action and name the first point where the observed result diverges from the expected result.
3. When execution is available, repeat from a clean test state. Remove one setup step at a time and restore it if the failure disappears. Vary one input at a time to find the boundary.
4. Keep a small table of cases with input, expected result, observed result and run count. Preserve intermittent failures as a ratio of observed failures to attempts. Redact personal data and credentials from any shared evidence.
5. Write a regression check that fails on the affected build and covers a nearby working case. Distinguish confirmed observations from hypotheses about the cause.

## Example

A user reports that filtering a list makes matching items disappear. Create 11 test items in a list with 10 rows per page. Give exactly one item the tag “urgent.” Open page two, then select that tag. Expect one matching item on the first page of results. If the list is empty, repeat the filter from page one and compare.

## Handoff

Return a short issue title, prerequisites, minimal steps, expected and actual behavior, evidence and the regression check. For the example, assert that applying a narrower filter resets pagination and displays the single matching item. If execution was unavailable, label both cases unrun.
