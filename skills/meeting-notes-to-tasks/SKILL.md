---
name: meeting-notes-to-tasks
description: Extract commitments, owners, dates, dependencies and unresolved decisions from meeting notes or a transcript for a task tracker or follow-up.
license: MIT
metadata:
  title: Meeting notes to tasks
  category: Operations
  summary: Pull out commitments, due dates and open questions, with a source for each task.
---

# Meeting notes to tasks

Use the meeting date, timezone and speaker labels when available. Work from the supplied record. Keep uncertain assignments visible.

## Extract commitments

1. Give each passage a locator such as a timestamp, speaker and line number, or section heading. Find promises, accepted assignments, decisions and suggestions.
2. Write each committed task as a verb and a deliverable. Keep an explicit assignee, a stated deadline and any blocking condition. Mark missing owners as unassigned. Keep suggestions and unanswered requests in an open questions list.
3. Merge repeated mentions of the same deliverable and owner. Apply a later correction when the record clearly supersedes an earlier agreement. Preserve both references when the conflict remains unresolved.
4. Convert relative dates only when the meeting date and wording make the result unambiguous. Preserve the original phrase alongside the date. Distinguish a review date from a delivery deadline.
5. Return a table with task, owner, due date, dependency and source. Follow it with decisions and questions that affect the work. Keep tasks as drafts unless the user requested changes to a tracker.

## Example

In a meeting on Monday, 6 July 2026, Mina says at 08:20, “I'll send the revised estimate tomorrow after the supplier confirms.” At 08:45 Jo asks, “Could we also add a comparison chart?”

| Task | Owner | Due | Dependency | Source |
| --- | --- | --- | --- | --- |
| Send the revised estimate | Mina | 7 July 2026 (tomorrow) | Supplier confirmation | 08:20 |

Ask whether the chart is in scope and who will own it. Jo's question alone does not establish an assignment.

## Check the handoff

Verify every named owner and date against the cited passage. Remove completed actions from the open task list and flag deadlines that depend on a still-unconfirmed event.
