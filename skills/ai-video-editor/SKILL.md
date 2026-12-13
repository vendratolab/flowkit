---
name: ai-video-editor
description: Turn raw footage, interviews or screen recordings into a finished video. Trim pauses and retakes, join clips, sync audio and export with an editing tool such as FFmpeg. With a timed transcript alone, produce a cut list.
license: MIT
metadata:
  title: AI video editor
  category: Media
  summary: Cut retakes, join the best takes and export a video or a timed edit list.
---

# AI video editor

Establish what the viewer should see or learn, the target runtime, framing and any moments to keep. Use the requested editor when available. Work on a copy and keep the source files local unless the user authorizes a transfer.

## Make the cut

1. Inspect each file’s duration, dimensions, rotation, frame rate, start time and audio tracks. Match any transcript to the correct take. With text alone, mark proposed cuts by exact phrases and supplied times. Leave unknown times open.
2. Pick the clearest complete take of each action. Without markers, scan for the action, then step frame by frame around it. To keep a confirmation screen, mark the first frame it appears and the first frame it disappears. Listen across speech edits to preserve complete words, natural pauses and corrections that change a claim.
3. Log the filename, source in and out, position in the new timeline and reason for each selection. Measure in elapsed seconds, excluding the out point. For straight cuts at normal speed, add each kept duration to the previous timeline end. Account separately for overlaps or speed changes.
4. If the user wants a video and the tools are available, assemble and export it to a new file. Keep linked sound in sync. Reframe around the action, check the crop through movement and time any captions to the edited sequence. If rendering is unavailable, deliver the edit list and identify what is missing.

## Example

A 15-second recording called `demo.mp4` shows a label printer. Remove the setup and a failed take. Keep the button press and the successful print.

| Source (s) | Output (s) | Keep |
| --- | --- | --- |
| 2–5 | 0–3 | Select the size and press Print |
| 9–14 | 3–8 | Show the label emerging and the finished text |

For this example, the recording has one video track and one audio track, both starting at zero. With [FFmpeg’s trim and concat filters](https://ffmpeg.org/ffmpeg-filters.html#concat), trim both streams and reset each segment’s timestamps before joining them.

```sh
ffmpeg -n -i demo.mp4 -filter_complex "
  [0:v]trim=start=2:end=5,setpts=PTS-STARTPTS[v0];
  [0:a]atrim=start=2:end=5,asetpts=PTS-STARTPTS[a0];
  [0:v]trim=start=9:end=14,setpts=PTS-STARTPTS[v1];
  [0:a]atrim=start=9:end=14,asetpts=PTS-STARTPTS[a1];
  [v0][a0][v1][a1]concat=n=2:v=1:a=1[v][a]" \
  -map "[v]" -map "[a]" -c:v libx264 -pix_fmt yuv420p \
  -c:a aac -movflags +faststart demo-cut.mp4
```

For silent footage, omit the audio branches, use `[v0][v1]concat=n=2:v=1:a=0[v]` and map only video.

## Check the export

Reopen the file. Verify duration, dimensions and intended streams. Watch and listen across each join, then inspect the opening and closing frames. In this example, expect eight seconds with the print beginning at second three. Check for clipped words, a flash of the failed take or a jump in sound. Return the file path, edit list and checks performed. Distinguish measured results from playback checks still needed.
