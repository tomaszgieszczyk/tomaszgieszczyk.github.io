# PDF to Summary

A workspace for turning PDFs into editable summaries, checking each result against the original document and exploring the library with a Gemini-powered in-app agent. Reusable AI skills let users configure document workflows through the UI, with automatic selection by the model.

## Using the workspace

Upload a PDF and choose a summary language. For a document with an embedded text layer, Poppler reads the pages locally. For a scan, select the Gemini parser. Both paths use Gemini to generate the summary.

Select a document in the library to open its drawer. Switch between the summary, extracted text, original PDF and processing details. In forms, the text view uses page coordinates to align labels and values. You can edit a summary, generate another language version and export the selected version as Markdown.

## Ask AI

Open Ask AI from the floating bottom-right chat button, or select AI Triage in the sidebar for the expanded view. Resize the drawer or expand it across the central workspace; the chosen layout and sidebar preference are remembered locally. Replies stream over SSE as Gemini generates them, and an expandable activity panel shows model requests and tool execution, not private reasoning.

Gemini uses 11 document/workspace tools and a separate workflow-loading tool implemented in Go:

| Tool | Purpose |
| --- | --- |
| `search_documents` | Search filenames, summaries and extracted text using keywords and date filters. |
| `recent_activity` | Review uploads, summary generations and saved edits. |
| `get_document` | Read a document's summary and extracted pages. |
| `propose_summary_edit` | Prepare a draft that the user explicitly chooses to save. |
| `application_help` | Explain where to find features and how to use them. |
| `create_chart` | Build bar or line charts from application statistics or supported PDF values. |
| `compare_documents` | Compare PDF page windows or saved summary versions with before/after evidence. |
| `extract_structured_data` | Extract fields into tables with literal values and source quotes checked against extracted pages. |
| `find_related_documents` | Assess thematic relationships between document excerpts using Gemini. |
| `find_duplicate_documents` | Detect identical originals by SHA-256 and potential similar versions through text overlap. |
| `get_processing_status` | Inspect recorded processing state, page counters, warnings and failures. |
| `load_skill` | Load the current instructions of a relevant enabled workflow configured by the user. |

For example, ask “Find documents about insurance uploaded this week”, “Summarise my recent work” or “Chart document uploads by day”. Description-based searches are translated into keywords; the search is lexical rather than embedding-based.

Workspace chart statistics are computed by the backend. PDF chart values must reference previously read pages and pass quote and number checks against the extracted text. Charts include a data/source table and SVG download. Proposed summary changes use revision checks to avoid overwriting newer edits.

This local workspace does not implement authentication or per-user access control.

## Skills configured in the UI

Open **Configuration → AI Skills** to create a reusable workflow. Give it a name, describe when it should be used and write the steps and expected output. Enable and save it; optional templates cover document comparison, invoice extraction and weekly review. Skills can be edited, disabled or deleted without changing repository files.

During a normal chat, Gemini receives the names and descriptions of enabled skills. It automatically chooses relevant workflows and calls `load_skill` to retrieve their full instructions on demand, then carries out the task with existing tools. Users do not need to select a skill before every message. The activity panel records each loaded skill's name and revision, including in saved conversation history.

Skills are instructions, not executable scripts or new permissions. Existing evidence checks and explicit approval for saving summary edits still apply. Redis persists the configuration; revision checks protect against stale edits. A request can load up to three distinct skills. Selection is model-driven, and disabling a skill prevents future loads but cannot revoke instructions already loaded by an active request.

## Conversations and history

Several chats can generate answers at once in one open browser tab. Each conversation has its own stream, draft input, Stop control and queue of follow-up questions. Selecting Documents or Reports hides the chat panel while requests continue. The floating button shows animated activity and a count of completed unread replies; history rows show activity for individual conversations.

Redis persists questions, answers, source references, charts, extracted tables and tool activity. Reopen a conversation from History, or use its action menu to rename or delete it. Renaming and deletion wait until its active answer finishes. Saved history survives container restarts through the Redis volume and AOF; removing the volume removes the data.

Streams, queues, unsent drafts and unread counts live in the current browser tab. Refreshing or closing it interrupts active generation; saved transcripts remain available. History is shared by this local workspace, and older transcript content is not necessarily retained in the model's bounded context.

## Evidence and limits

Document tools inspect bounded page and candidate windows and report their limits. Extraction checks literal values and quotes against stored text; field interpretation still depends on the model. Related-document matching evaluates excerpts with Gemini rather than using an embedding index. Duplicate detection distinguishes identical file hashes from heuristic text overlap and never deletes documents. Saved conversations can retain earlier excerpts after their source PDFs expire.

## How it works

- A Go API receives uploads. A separate Go worker picks up jobs from Redis Streams and records progress page by page.
- Redis Pub/Sub and WebSocket events tell the browser when a document changes. The workspace displays completed, partial and failed outcomes.
- The agent follows hexagonal architecture: model, workspace and read-only skill-catalog ports isolate the Go core from Gemini, Redis and HTTP adapters. Skill configuration uses a separate write port that is not exposed to the model.
- Gemini function calling drives the tool loop. Its streaming response is relayed to the browser over Server-Sent Events, alongside tool activity and final chart artifacts.
- Documents and Reports are separate React and Vite applications behind one gateway. Docker Compose runs the local stack.
- Reports list upcoming expiry dates. By default, documents remain available for seven days after processing finishes. A newly generated summary restarts the timer.

## Source and setup

The source repository contains the Docker Compose quick start and configuration reference. [Open the source repository](https://github.com/tomaszgieszczyk/pdf-to-summary).

[Return to the portfolio](https://tomaszgieszczyk.github.io/#work)
