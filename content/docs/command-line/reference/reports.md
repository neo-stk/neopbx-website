---
title: neopbx reports
description: 4 commands. Reports over the calls, queues, agents, groups, trunks and the audit log, as tables, CSV and PDF.
order: 67
quoted: true
icon: bar_chart
---

Reports over the calls, queues, agents, groups, trunks and the audit log, as tables, CSV and PDF.

`neopbx reports --help` lists the same commands in the terminal. The flags every command takes are in the [command reference](/docs/command-line/reference#flags-for-every-command).

## neopbx reports export

Export a report as a CSV or PDF file.

Takes the parameters of neopbx reports run and writes at most 100000 rows (5000 in a PDF) with the totals. Use -o to save the file. The export is written to the audit log.

```text quoted
neopbx reports export <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the report's id, from neopbx reports list |

| Flag | What it is |
|---|---|
| `--format csv\|pdf` | csv (the default) or pdf |
| `--from FROM` | the first day, YYYY-MM-DD; default six days before --to |
| `--to TO` | the last day, YYYY-MM-DD; default today |
| `--time-zone TIME_ZONE` | an IANA time zone for days, hours and weekdays |
| `--department DEPARTMENT` | only this department |
| `--extension EXTENSION` | only this extension |
| `--queue QUEUE` | only this queue |
| `--trunk TRUNK` | only this trunk |
| `--inbound-rule INBOUND_RULE` | only calls this inbound rule sent on |
| `--tag TAG` | only calls a call flow gave this tag |
| `--ring-group RING_GROUP` | only this ring group |
| `--ivr-menu IVR_MENU` | only this IVR menu |
| `--direction internal\|inbound\|outbound\|emergency` | only calls of this direction |
| `--outcome answered\|missed\|abandoned\|failed` | only calls of this class |
| `--group-by GROUP_BY` | how rows group; neopbx reports list names the choices |
| `--sla-seconds N` | the SLA time for every queue, 1 to 3600 |
| `--short-abandon-seconds N` | callers who hang up within this time leave the SLA count |
| `--action ACTION` | audit entries of this action or area |

Needs the permission report.view; only reads. Calls `GET /api/reports/{id}/export`.

```bash quoted
neopbx reports export calls_by_hour --from 2026-12-01 --to 2026-12-31 -o december.csv
neopbx reports export queue_performance --format pdf -o queues.pdf
```

## neopbx reports filters

Show the departments, extensions, queues, trunks, ring groups and IVR menus the reports can filter by.

```text quoted
neopbx reports filters [flags]
```

Needs the permission report.view; only reads. Calls `GET /api/reports/filters`.

```bash quoted
neopbx reports filters --json
```

## neopbx reports list

List the reports you may run, with their parameters and columns.

```text quoted
neopbx reports list [flags]
```

| Flag | What it is |
|---|---|
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs the permission report.view; only reads. Calls `GET /api/reports`.

```bash quoted
neopbx reports list
neopbx reports list --all --value id
```

## neopbx reports run

Run a report and show its rows.

Shows one page of rows and says how many there are; --json has the columns, the totals and the period. Durations are milliseconds in the answer.

```text quoted
neopbx reports run <id> [flags]
```

| Argument | What it is |
|---|---|
| `<id>` | the report's id, from neopbx reports list |

| Flag | What it is |
|---|---|
| `--from FROM` | the first day, YYYY-MM-DD; default six days before --to |
| `--to TO` | the last day, YYYY-MM-DD; default today |
| `--time-zone TIME_ZONE` | an IANA time zone for days, hours and weekdays |
| `--department DEPARTMENT` | only this department |
| `--extension EXTENSION` | only this extension |
| `--queue QUEUE` | only this queue |
| `--trunk TRUNK` | only this trunk |
| `--inbound-rule INBOUND_RULE` | only calls this inbound rule sent on |
| `--tag TAG` | only calls a call flow gave this tag |
| `--ring-group RING_GROUP` | only this ring group |
| `--ivr-menu IVR_MENU` | only this IVR menu |
| `--direction internal\|inbound\|outbound\|emergency` | only calls of this direction |
| `--outcome answered\|missed\|abandoned\|failed` | only calls of this class |
| `--group-by GROUP_BY` | how rows group; neopbx reports list names the choices |
| `--sla-seconds N` | the SLA time for every queue, 1 to 3600 |
| `--short-abandon-seconds N` | callers who hang up within this time leave the SLA count |
| `--action ACTION` | audit entries of this action or area |
| `--limit N` | how many rows one page holds (the server has a default and a maximum) |
| `--offset N` | how many rows to skip |
| `--all` | read every page from --offset on and show all rows |

Needs the permission report.view; only reads. Calls `GET /api/reports/{id}`.

```bash quoted
neopbx reports run calls_by_extension --from 2026-12-01 --to 2026-12-07
neopbx reports run queue_sla --queue 3 --sla-seconds 30 --json
```
