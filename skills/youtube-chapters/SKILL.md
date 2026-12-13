---
name: youtube-chapters
description: Create manual YouTube chapters from a finished video's timed transcript, subtitles or shot log. Verify the start of each section and return timestamps and titles for the video description.
license: MIT
metadata:
  title: YouTube chapters
  category: Media
  summary: Turn a timed transcript into a checked list of chapter titles and timestamps for a YouTube description.
---

# YouTube chapters

Use the final cut's runtime and a transcript or shot log timed from the start of that cut. Check for changes such as a new intro or a removed sponsor segment. If timing is missing or belongs to a different cut, draft section titles and request the final timings. Never guess times from word counts.

## Build the chapter list

1. Identify moments a viewer might want to revisit. Mark the first cue that starts each explanation, demonstration or question. Include the setup someone needs to follow along.
2. Give each section a short, distinct title in the video's language. Prefer specific actions such as “Align the hinges” over “Step 2.” Keep claims within what the section shows.
3. Convert starts to whole elapsed seconds, rounding down. Start at `00:00` and keep at least three entries in increasing order. Subtract each start from the next, using the video end for the last one. Every interval must last at least ten seconds under [YouTube’s chapter rules](https://support.google.com/youtube/answer/9884579?hl=en).
4. Merge short sections into a related neighbor and adjust its title. If fewer than three useful sections remain, explain the constraint and return a simple outline.

## Example

A 02:08 craft tutorial shows a pocket notebook and materials at 00:00, starts folding paper at 00:19, begins stitching the spine at 00:54 and trims the thread at 02:02. The final six seconds belong with stitching.

```text
00:00 Pocket notebook and materials
00:19 Fold the pages
00:54 Stitch the spine and trim the thread
```

## Check and deliver

Recheck each timestamp against the matching cue. If playback is available, seek to each start and confirm it lands before the key action. State whether you checked the transcript alone or watched the cut. Put only timestamp and title pairs in one plain-text block, one per line. Omit the end marker and keep review notes outside the block.
