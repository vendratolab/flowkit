---
name: workflow-blueprint
description: Turn a manual process into an automation plan with triggers, field mappings, failure paths and acceptance tests when someone wants to design a new workflow.
license: MIT
metadata:
  title: Workflow blueprint
  category: Automation
  summary: Map a manual process into triggers, actions, fallback steps and tests.
---

# Workflow blueprint

Start with one real or fictional item moving through the process. Identify who starts it, which record matters, what changes and what a successful finish looks like.

## Design the flow

1. Write one sentence in the form “When this event happens, change this record once, then confirm this outcome.” Specify which system owns the record.
2. Trace the item through each step. Use a table with columns for step, input fields, condition, action, output fields and failure route. Mark human decisions explicitly.
3. Choose a stable key for each write. Distinguish a repeated delivery of the same event from a second valid action by the same person. If the destination cannot enforce uniqueness, describe the risk of concurrent runs.
4. Decide how to recover from a partial run. Record which writes succeeded, which can safely repeat and what evidence a reviewer needs when the outcome is unknown.
5. Translate the steps into the user's chosen tools where supported. Mark any unverified connector operation as a requirement to check. Keep the plan independent of live accounts and credentials.

## Example

A new intake form submission should create a work item and notify the assigned team. Use the submission ID as the work item's external key. Save the resulting item ID before posting a notification. A missing team goes to the intake queue with the item ID. If posting fails, retry only the notification after checking its delivery status.

## Check the plan

Walk through a valid submission, a duplicate delivery, two different submissions from one person and a timeout after the first write. Give the expected record count and notification state for each. Flag any outcome that requires manual reconciliation.
