---
name: caption-editor
description: Create or repair video captions and subtitles from timed speech. Deliver an SRT or WebVTT track with speaker cues, relevant sounds and sync checks.
license: MIT
metadata:
  title: Caption editor
  category: Media
  summary: Turn timed speech into readable SRT or WebVTT captions and check the timing against the final cut.
---

# Caption editor

Identify the final cut, language and target player. Use its required format, defaulting to WebVTT for web playback. If the transcript has no timestamps, align it to the recording when tools allow. Otherwise return untimed caption text and request the recording or timed transcript.

## Build the track

1. Work in elapsed time from the start of the final cut. If times refer to raw footage, map them through the edits or align again. Check the first and last spoken phrases for drift.
2. Verify names, numbers and negations against the recording. Flag unclear words for review. Identify speakers when the picture leaves doubt. Include sounds that explain a reaction or change the meaning.
3. Group words into short phrases. Break lines at natural pauses, keeping names and quantities together. Aim for one or two lines per cue. Split long passages at a known word boundary and keep the next line from revealing a surprise early.
4. Write UTF-8 text with a blank line between cues. For [WebVTT](https://www.w3.org/TR/webvtt1/), start with `WEBVTT` and a blank line. For [SRT](https://www.loc.gov/preservation/digital/formats/fdd/fdd000569.shtml), omit the header, number each cue on its own line starting at 1 and use commas before milliseconds in both timestamps.

## Example

In a shop demo, a bell rings from 0.5 to 1.5 seconds. An offscreen guide speaks from 1.8 to 4.3 seconds. Deliver this WebVTT track.

```text
WEBVTT

00:00:00.500 --> 00:00:01.500
[doorbell rings]

00:00:01.800 --> 00:00:04.300
Guide: We're open until six.
```

The second SRT cue should start with `2` on one line and `00:00:01,800 --> 00:00:04,300` on the next.

## Check playback

Parse the saved track when possible. Confirm the cue count, nondecreasing start times, positive durations and no accidental overlaps. Check the last end time against the media duration. Play through scene changes with sound for sync and on mute for readability. Keep review notes outside the caption file and list any checks you could not perform.
