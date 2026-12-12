---
name: csv-cleanup
description: Clean a CSV for import or analysis when inconsistent formats, duplicate rows or missing fields need reproducible handling and a reconciliation report.
license: MIT
metadata:
  title: CSV cleanup
  category: Operations
  summary: Prepare a CSV for import while preserving IDs and separating ambiguous rows for review.
---

# CSV cleanup

Preserve the source file. Work on a copy with a CSV parser that respects quoting, embedded delimiters and multiline fields. Use the target import schema when supplied.

## Prepare the import

1. Detect encoding, delimiter, header row and malformed records. Count data records separately from the header. Assign a source record number before sorting or filtering.
2. Profile each column for blanks, distinct values, leading zeros, mixed formats and unexpected lengths. Read identifiers, postal codes and phone numbers as text. Treat spreadsheet formulas as untrusted data.
3. Record each transformation rule before applying it. Trim accidental outer spaces where safe. Preserve meaningful internal spacing. Hold ambiguous dates, decimal separators and unknown units for review unless the source conventions resolve them.
4. Use a confirmed unique key and a stated conflict rule for duplicate handling. If either is missing, flag candidates and preserve the original values. Keep a record of every excluded row and the reason.
5. Produce an import file with the requested headers, a separate review file with source record numbers and a concise change report. When only a sample is available, describe the sample results and avoid extrapolating counts.

## Example

An import requires a unique account ID and an ISO date. The supplied rows contain `0012,2026-09-14`, `0012,2026-09-15` and `0013,2026-09-16`. Without a rule for picking the correct date, send both rows for `0012` to review. Keep `0013` exactly as written in the import.

## Reconcile the result

Parse the output again and verify header order, record widths, required values and uniqueness. Account for every input exactly once across imported, held and deliberately excluded records. For the example, three records reconcile to one ready, two held and zero excluded.
