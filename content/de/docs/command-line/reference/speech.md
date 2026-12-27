---
title: neopbx speech
description: 15 Befehle. Transkripte, Zusammenfassungen und die Sprach-Engines: die lokale Engine und ein OpenAI-kompatibler Dienst.
order: 52
quoted: true
---

Transkripte, Zusammenfassungen und die Sprach-Engines: die lokale Engine und ein OpenAI-kompatibler Dienst.

Die Befehle stehen hier auf Englisch, so wie die Kommandozeile sie mit `neopbx speech --help` zeigt. Die Flags, die jeder Befehl kennt, stehen in der [Befehlsreferenz](/docs/command-line/reference#flags-for-every-command).

## neopbx speech check

Check that the service's address and key work.

Asks the service for its model list and sends nothing else.

```text quoted
neopbx speech check [flags]
```

Needs the permission server.config; changes something, so the token needs read and write access; runs something on the server or a phone. Calls `POST /api/speech/check`.

```bash quoted
neopbx speech check
```

## neopbx speech install

Install the local engine and a model in the background.

Fetches the engine when it is missing, then the model, each checked against its pinned checksum. neopbx speech status shows the progress.

```text quoted
neopbx speech install <name> [flags]
```

| Argument | What it is |
|---|---|
| `<name>` | the model, from neopbx speech models |

Needs the permission server.config; changes something, so the token needs read and write access; runs something on the server or a phone. Calls `POST /api/speech/models/{name}/install`.

```bash quoted
neopbx speech install base
```

## neopbx speech models

List the models of the local engine.

```text quoted
neopbx speech models [flags]
```

Needs the permission server.config; only reads. Calls `GET /api/speech/models`.

```bash quoted
neopbx speech models
```

## neopbx speech recording

Show the transcript and summary of a recording.

```text quoted
neopbx speech recording <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the recording's id, from neopbx recordings list |

Needs a signed-in account; only reads. Calls `GET /api/speech/recordings/{id}`.

```bash quoted
neopbx speech recording 3f2a9c1e0b7d4a55
```

## neopbx speech remove-model

Delete a model of the local engine.

```text quoted
neopbx speech remove-model <name> [flags]
```

| Argument | What it is |
|---|---|
| `<name>` | the model, from neopbx speech models |

Needs the permission server.config; changes something, so the token needs read and write access; deletes or ends something for good, so it asks first unless --yes is given. Calls `DELETE /api/speech/models/{name}`.

```bash quoted
neopbx speech remove-model small --yes
```

## neopbx speech search

Search the transcripts and summaries you may read.

```text quoted
neopbx speech search --q Q [flags]
```

| Flag | What it is |
|---|---|
| `--q Q` | the text, 2 to 200 characters (required) |
| `--source voicemail\|recording` | only one kind |
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs a signed-in account; only reads. Calls `GET /api/speech/search`.

```bash quoted
neopbx speech search --q invoice
neopbx speech search --q Rückruf --source voicemail
```

## neopbx speech set

Change the speech settings; settings you leave out stay as they are.

local and service take JSON objects whose members you leave out stay as they are. Setting a role to openai sends audio or text to that service.

```text quoted
neopbx speech set [flags]
```

| Flag | What it is |
|---|---|
| `--transcription off\|local\|openai` | the engine of transcripts |
| `--transcribe-voicemail` | transcripts of voicemail messages |
| `--transcribe-recordings` | transcripts of call recordings |
| `--language LANGUAGE` | empty for the box's or the server's language, auto to detect, or a code such as de |
| `--text-generation off\|openai` | the engine of summaries |
| `--summarize-voicemail` | summaries of voicemail messages |
| `--summarize-recordings` | summaries of recordings |
| `--score-sentiment` | score the mood of recorded calls, in the departments that get summaries |
| `--summary-departments A,B` | department ids that get summaries and sentiment scores |
| `--summary-prompt SUMMARY_PROMPT` | instructions for a summary; empty for the built-in ones |
| `--text-to-speech off\|openai` | the engine that speaks texts |
| `--local JSON` | the local engine: model, threads, nice, max_jobs, time_budget_seconds, max_audio_seconds |
| `--service JSON` | the service: base_url, speech_to_text_model, text_model, text_to_speech_model, voice, allow_private, timeout_seconds, max_upload_bytes, retries |
| `--api-key-stdin` | read the api key from standard input (its first line), so it stays out of the command line |
| `--api-key-fd N` | read the api key from the open file descriptor N, 3 or higher (its first line) |
| `--api-key API_KEY` | the service's key; empty removes it |

Needs the permission server.config; changes something, so the token needs read and write access. Calls `PATCH /api/speech/settings`.

```bash quoted
neopbx speech set --transcribe-recordings true --local '{"model":"small"}'
neopbx speech set --service '{"base_url":"https://api.openai.com/v1","speech_to_text_model":"whisper-1"}' --api-key-stdin --transcription openai
```

## neopbx speech settings

Show the speech settings.

```text quoted
neopbx speech settings [flags]
```

Needs the permission server.config; only reads. Calls `GET /api/speech/settings`.

```bash quoted
neopbx speech settings
```

## neopbx speech speak

Speak a text with the text-to-speech engine and save it as a WAV file.

Write it to a file with -o.

```text quoted
neopbx speech speak [flags]
```

| Flag | What it is |
|---|---|
| `--text TEXT` | 1 to 1000 characters |
| `--language LANGUAGE` | a language code such as de |

Needs the permission server.config; changes something, so the token needs read and write access; runs something on the server or a phone. Calls `POST /api/speech/speak`.

```bash quoted
neopbx speech speak --text "Guten Tag" --language de -o hello.wav
```

## neopbx speech status

Show whether each engine can run, what is installed and the queue.

```text quoted
neopbx speech status [flags]
```

Needs the permission server.config; only reads. Calls `GET /api/speech/status`.

```bash quoted
neopbx speech status
```

## neopbx speech summarize-recording

Summarise a recording that has a transcript.

```text quoted
neopbx speech summarize-recording <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the recording's id, from neopbx recordings list |

Needs a signed-in account; changes something, so the token needs read and write access; runs something on the server or a phone. Calls `POST /api/speech/recordings/{id}/summarize`.

```bash quoted
neopbx speech summarize-recording 3f2a9c1e0b7d4a55
```

## neopbx speech summarize-voicemail

Summarise a voicemail message that has a transcript.

```text quoted
neopbx speech summarize-voicemail <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the message's id, from neopbx voicemail messages |

Needs a signed-in account; changes something, so the token needs read and write access; runs something on the server or a phone. Calls `POST /api/speech/voicemail/{id}/summarize`.

```bash quoted
neopbx speech summarize-voicemail 41
```

## neopbx speech transcribe-recording

Make the transcript of a recording.

```text quoted
neopbx speech transcribe-recording <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the recording's id, from neopbx recordings list |

Needs a signed-in account; changes something, so the token needs read and write access; runs something on the server or a phone. Calls `POST /api/speech/recordings/{id}/transcribe`.

```bash quoted
neopbx speech transcribe-recording 3f2a9c1e0b7d4a55
```

## neopbx speech transcribe-voicemail

Make the transcript of a voicemail message again.

```text quoted
neopbx speech transcribe-voicemail <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the message's id, from neopbx voicemail messages |

Needs a signed-in account; changes something, so the token needs read and write access; runs something on the server or a phone. Calls `POST /api/speech/voicemail/{id}/transcribe`.

```bash quoted
neopbx speech transcribe-voicemail 41
```

## neopbx speech voicemail

Show the transcript and summary of a voicemail message.

```text quoted
neopbx speech voicemail <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the message's id, from neopbx voicemail messages |

Needs a signed-in account; only reads. Calls `GET /api/speech/voicemail/{id}`.

```bash quoted
neopbx speech voicemail 41
```
