---
name: release-notes
description: Write user-facing release notes from a commit range, pull requests or a changelog while separating shipped behavior from work awaiting rollout.
license: MIT
metadata:
  title: Release notes
  category: Development
  summary: Turn commits and pull requests into release notes with clear rollout status and upgrade steps.
---

# Release notes

Identify the audience, previous version, target version and evidence of availability. If the release boundary is uncertain, label the result a draft and state the assumed range.

## Trace each change

1. List the merged changes in scope. For a Git comparison, check that the starting version is an ancestor of the target. Inspect the final diff as well as commit messages to catch reversions and partial work.
2. Group related changes by the behavior a reader will notice. Remove duplicates and internal refactors with no impact on usage, performance or compatibility. Keep a source reference for each item.
3. Check delivery evidence per platform, plan and feature flag. Separate released functionality, limited rollout and pending work. Keep unconfirmed items out of the published section.
4. Lead with required user actions and breaking changes. Describe who is affected, what changed, what to do and how to confirm success. Follow with improvements, fixes and known limitations.
5. Deliver the reader-facing copy and a separate review list of source references and outstanding questions. Exclude internal ticket details, private account information and confidential implementation notes from public copy.

## Example

A pull request adds a new export format. Its follow-up disables the feature flag before the release. A separate fix for clipped PDF headings is verified in the released build. The public note can say “Long headings now wrap onto a second line in PDF exports.” Keep the new format in the review list until its availability is confirmed.

## Final check

Read every claim against the target version. Confirm that any migration command or example applies to that version, and that numbers come from measured results. Do not infer release dates from merge timestamps.
