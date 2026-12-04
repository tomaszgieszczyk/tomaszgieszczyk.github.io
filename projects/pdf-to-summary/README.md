# PDF to Summary

A workspace for turning PDFs into editable summaries, checking each result against the original document and exploring the library with a Gemini-powered in-app agent.

## Using the workspace

Upload a PDF and choose a summary language. For a document with an embedded text layer, Poppler reads the pages locally. For a scan, select the Gemini parser. Both paths use Gemini to generate the summary.

Select a document in the library to open its drawer. Switch between the summary, extracted text, original PDF and processing details. In forms, the text view uses page coordinates to align labels and values. You can edit a summary, generate another language version and export the selected version as Markdown.

## Ask AI

Open Ask AI from the top-right button. Its drawer can be resized or expanded across the central workspace. Replies stream as Gemini generates them, and the activity panel shows model and tool progress. You can queue follow-up questions while an answer is still in progress.

Gemini selects from six tools implemented in Go:

| Tool | Purpose |
| --- | --- |
| `search_documents` | Search filenames, summaries and extracted text using keywords and date filters. |
| `recent_activity` | Review uploads, summary generations and saved edits. |
| `get_document` | Read a document's summary and extracted pages. |
| `propose_summary_edit` | Prepare a draft that the user explicitly chooses to save. |
| `application_help` | Explain where to find features and how to use them. |
| `create_chart` | Build bar or line charts from application statistics or supported PDF values. |

For example, ask “Find documents about insurance uploaded this week”, “Summarise my recent work” or “Chart document uploads by day”. Description-based searches are translated into keywords; the search is lexical rather than embedding-based.

Workspace chart statistics are computed by the backend. PDF chart values must reference previously read pages and pass quote and number checks against the extracted text. Charts include a data/source table and SVG download. Proposed summary changes use revision checks to avoid overwriting newer edits.

This local workspace does not implement authentication or per-user access control.

## How it works

- A Go API receives uploads. A separate Go worker picks up jobs from Redis Streams and records progress page by page.
- Redis Pub/Sub and WebSocket events tell the browser when a document changes. The workspace displays completed, partial and failed outcomes.
- The agent follows hexagonal architecture: model and workspace ports isolate the Go core from Gemini, Redis and HTTP adapters.
- Gemini function calling drives the tool loop. Its streaming response is relayed to the browser over Server-Sent Events, alongside tool activity and final chart artifacts.
- Documents and Reports are separate React and Vite applications behind one gateway. Docker Compose runs the local stack.
- Reports list upcoming expiry dates. By default, documents remain available for seven days after processing finishes. A newly generated summary restarts the timer.

## Source and setup

The source repository contains the Docker Compose quick start and configuration reference. [Open the source repository](https://github.com/tomaszgieszczyk/pdf-to-summary).

[Return to the portfolio](https://tomaszgieszczyk.github.io/#work)
