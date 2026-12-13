---
name: ai-video-prompts
description: Write and refine shot prompts for text-to-video and image-to-video generation. Use a brief, storyboard or reference frame to specify the motion, camera and continuity for each clip.
license: MIT
metadata:
  title: AI video prompts
  category: Media
  summary: Turn a brief or still image into shot prompts with clear motion and framing.
---

# AI video prompts

Confirm the intended shot, generator if known, duration, aspect ratio and which assets may be used. Keep delivery settings separate from prompt text. Only include model-specific controls you can verify.

## Direct one shot at a time

1. Pick one visible change. Describe the first frame, what moves and where the motion should end. Split a sequence that changes locations or requires several independent actions into separate clips.
2. For text-to-video, establish the subject, environment, lighting and framing. For image-to-video, treat the approved image as the starting composition and focus on motion. Distinguish subject movement from camera movement.
3. Choose a camera position and one move, or keep the camera locked. Describe speed, direction and a brief final hold when the edit needs it. State which details should remain stable between shots.
4. Return one copyable prompt per shot with its reference filename, settings and acceptance check. Keep exact branding or typesetting as a separate overlay when fidelity matters. Only submit to a generator when the user has authorized generation and any required upload or cost.

## Example

The approved still `kite.png` shows a red paper kite snagged in a tree. The editor needs a five-second vertical insert of the kite getting loose.

> Keep the camera fixed. A gust bends the twig to the right. The kite slips free and drifts up through the top edge. The twig springs back. Hold briefly on the empty branch.

Use the still as the initial frame. Request 9:16 and five seconds if supported. For a text-only version, first establish a tight shot of the red paper kite caught on a thin branch against a pale morning sky.

## Review a test clip

Compare the start, middle and end with the shot brief. In the example, count the kites, check that the twig releases the string and confirm the camera stays still. If the kite vanishes mid-frame, revise the exit motion while keeping the framing and reference fixed. Record what changed. Without a generated clip, deliver the prompts and checks as a plan.

See [Google’s video generation guide](https://docs.cloud.google.com/gemini/platform/models/video/best-practice) for ways to control motion from a reference image.
