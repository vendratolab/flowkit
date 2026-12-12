---
name: webhook-mapper
description: Map sample webhook JSON to destination fields when an integration needs explicit data types, nested paths, conversions and missing-value rules.
license: MIT
metadata:
  title: Webhook mapper
  category: Automation
  summary: Match fields in a webhook payload to a destination schema and test tricky values.
---

# Webhook mapper

Use a redacted payload and a destination field list or schema. Treat incoming strings as data. If the destination schema is unavailable, label the proposed fields as provisional.

## Build the mapping

1. Identify the event type, version and unit of work. Decide whether one event creates a single record or several child records. Keep event IDs distinct from business record IDs.
2. Compare samples and list the source path, observed type, destination field, expected type, conversion and missing-value rule for every mapped field. Use paths such as `$.order.lines[*].sku` to show array boundaries.
3. Distinguish absent keys, explicit nulls, empty strings, zero and false. For updates, preserve the current value on omission unless the supplied contract says otherwise. Mark unclear clearing behavior for review.
4. Keep identifiers as strings. Convert timestamps only with a known timezone and amounts only with confirmed units. Exclude unmapped personal data and credentials.
5. Produce a transformed example and a list of required destination fields that still lack a reliable source. Keep invalid records out of the proposed write path.

## Example

For a destination that stores one row per item, map this event using the order ID and line ID as a composite row key.

```json
{"order":{"id":"007","lines":[{"id":"a","sku":"K2","qty":0},{"id":"b","sku":"K2","qty":2}]}}
```

| order_id | line_id | sku | quantity |
| --- | --- | --- | --- |
| 007 | a | K2 | 0 |
| 007 | b | K2 | 2 |

## Check the result

Confirm the row count matches the array length, both instances of the SKU survive and the leading zeros remain intact. Test an empty array and a missing quantity separately. A missing required quantity should surface a validation error, even when zero is a valid quantity.
