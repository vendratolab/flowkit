# FlowKit

[FlowKit](https://flowkit.live/) is Vendrato’s open-source library of AI agent skills, automation nodes and multi-step workflow templates. Search by task or app, inspect the source and take just the files you need.

[Browse AI skills](https://flowkit.live/skills/) · [Download all skills](https://flowkit.live/skills/all.zip) · [Find a node](https://flowkit.live/nodes/) · [Browse workflows](https://flowkit.live/workflows/) · [Read the guides](https://flowkit.live/blog/)

## Use a skill

Each directory under [skills](skills/) contains a standalone `SKILL.md` with instructions, an example and checks. No API key, execution service or install script is required to read them.

1. Pick a task, for example [Meeting notes to tasks](skills/meeting-notes-to-tasks/SKILL.md).
2. Download and unzip [the skill](https://flowkit.live/skills/meeting-notes-to-tasks.zip), then copy the entire folder to your agent’s skills directory. If your tool accepts a skill ZIP, use its import screen. For a one-off task, paste the Markdown into a conversation.
3. Try it with a short example and review the result before taking action.

> Use meeting-notes-to-tasks on this note. Sam will share the revised menu by Friday. Jo suggested printing it in color. Keep suggestions separate from commitments.

The expected result includes one task for Sam. The printing idea remains a suggestion.

### Video, audio and images

These skills guide your agent. Rendering or editing files requires access to the source media and a compatible tool. For example, try the video editor with a timed transcript for a cut list, or give an agent with FFmpeg a copy of the recording to export a new file.

| Skill | What you get |
| --- | --- |
| [AI video editor](skills/ai-video-editor/SKILL.md) | An edited video or a cut list with source and output times |
| [Short-form clipper](skills/short-form-clipper/SKILL.md) | Standalone highlights for Shorts, Reels or TikTok |
| [Caption editor](skills/caption-editor/SKILL.md) | An SRT or WebVTT caption track for the final cut |
| [Podcast editor](skills/podcast-editor/SKILL.md) | A dialogue edit with listening and loudness checks |
| [Video script writer](skills/video-script-writer/SKILL.md) | A timed script and clean narration copy |
| [Storyboard planner](skills/storyboard-planner/SKILL.md) | A shot-by-shot plan and a filming order |
| [AI video prompts](skills/ai-video-prompts/SKILL.md) | Prompts for generating individual shots from text or stills |
| [Audio description](skills/audio-description/SKILL.md) | Narration cues for important visual details |
| [Thumbnail designer](skills/thumbnail-designer/SKILL.md) | A cover image or layout with a small-screen check |
| [Product photo editor](skills/product-photo-editor/SKILL.md) | Consistent listing images or an edit sheet by variant |
| [YouTube chapters](skills/youtube-chapters/SKILL.md) | A timestamped chapter list for the video description |
| [Video analytics review](skills/video-analytics-review/SKILL.md) | One edit to test against audience retention data |

### Automation, operations, marketing and development

| Skill | What you get |
| --- | --- |
| [Workflow blueprint](skills/workflow-blueprint/SKILL.md) | A plan with triggers, field mappings and failure paths |
| [Webhook mapper](skills/webhook-mapper/SKILL.md) | A field map from an example payload |
| [Automation audit](skills/automation-audit/SKILL.md) | A trace of where a workflow lost or repeated a record |
| [Meeting notes to tasks](skills/meeting-notes-to-tasks/SKILL.md) | Draft tasks linked to their source notes |
| [CSV cleanup](skills/csv-cleanup/SKILL.md) | A repeatable cleanup plan that preserves IDs |
| [Campaign brief](skills/campaign-brief/SKILL.md) | A creative brief with a measurable goal |
| [Voice of the customer](skills/customer-voice/SKILL.md) | Feedback themes with evidence |
| [Release notes](skills/release-notes/SKILL.md) | A user-facing summary of shipped changes |
| [Bug reproduction](skills/bug-reproduction/SKILL.md) | Steps to reproduce and a regression check |

## Use an automation template

Pick a single [node](nodes/) or a complete [workflow](workflows/). Open the matching platform file, inspect the JSON, and adapt it to your version of n8n, Make or BuildShip. Some conversions require manual configuration. Check endpoints, replace placeholders, reconnect credentials in your platform and test in a separate workspace with fictional data before enabling triggers. The build checks file structure and links. It never runs a workflow against a live account.

Machine-readable catalogs are available at [skills.json](https://flowkit.live/skills.json), [nodes.json](https://flowkit.live/nodes.json), [workflows.json](https://flowkit.live/workflows.json) and [catalog/index.json](https://flowkit.live/catalog/index.json).

## Run locally

Use Node.js 22.23.4 or a newer supported LTS and npm.

```sh
git clone https://github.com/vendratolab/flowkit.git
cd flowkit
npm ci
npm run dev
```

The site uses Astro and builds static files. Restart the dev server after changing a skill or template to regenerate its downloadable artifacts. Run `npm test` for a clean build and offline checks, then `npm run preview` to inspect the result. Deploy `dist/` after `npm run build`. Set your own site URL and analytics before deploying a fork.

## Contribute

See [CONTRIBUTING.md](CONTRIBUTING.md) to add a skill, node or workflow. [Open an issue](https://github.com/vendratolab/flowkit/issues) with a reproducible example or a request.

## License

The code and original skills and templates are available under the [MIT license](LICENSE). Vendrato and third-party names and marks belong to their respective owners. Use of a mark identifies the publisher or compatible service and does not imply endorsement. Dependencies retain their own licenses.

Built by [Vendrato](https://vendrato.com/).
