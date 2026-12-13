---
name: podcast-editor
description: Use for podcast editing and interview cleanup. Cut retakes, reduce background noise, balance voices and check audio loudness and true peaks before delivering the episode.
license: MIT
metadata:
  title: Podcast editor
  category: Media
  summary: Clean up speech, balance the host and guest, and check the exported episode for loudness and rough cuts.
---

# Podcast editor

Confirm the target length, destination and any passages to keep intact. Work on a copy. With only a transcript or no editing tools, return a proposed cut list with available timestamps, reasons and listening checks. Leave unmeasured levels blank.

## Edit the episode

1. Align separate microphones on a shared sound and compare sync near the end. Keep tracks linked during cuts. Log the source time range, speaker and reason for each removal.
2. Trim false starts and duplicate takes while preserving corrections, qualifications and pauses that carry meaning. Join at a quiet point. Use a short crossfade or matching room tone if the background jumps.
3. For steady hiss, sample a passage containing only the noise. Preview gentle [noise reduction](https://manual.audacityteam.org/man/noise_reduction.html) on the quietest voice. Back off if consonants disappear or speech sounds metallic. Repair isolated clicks individually.
4. Adjust clip gain so the listener can follow each speaker at one volume. Lower music under dialogue. Compare the edited and original voices at similar playback levels.
5. Measure integrated loudness over the entire mix and check the highest true peak. Follow the destination's specification. For [Apple Podcasts](https://podcasters.apple.com/support/893-audio-requirements), aim for −16 LKFS within 1 dB and keep true peak at or below −1 dBTP before encoding. Recheck after each adjustment.

## Example

In a fictional interview, the guest says “We opened in May” at 02:10 and corrects it to “June, actually” at 02:13. Keep the correction. A mix at −20 LKFS with a peak of −2 dBTP would peak at +2 dBTP after a uniform 4 dB boost. Tame the loudest moment first, then adjust and measure again.

## Listen to the export

Save the master and requested delivery file separately. Reopen the delivery file and measure it again. Listen to the opening, every splice, the quietest answer, loudest laugh and ending for missing words, distortion or abrupt changes. Return file paths, duration, cut list, measured levels and any passages still needing review. Specify which sections you actually heard.
