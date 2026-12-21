---
title: Real-network test
description: Check registration, routing, audio and caller ID on a real provider trunk with a capped test.
order: 12
icon: network_check
---

The real-network test checks a registered trunk on a dedicated test server. It can place a call out through the provider and back to one of the trunk's own numbers. NeoPBX checks audio in both directions, the caller ID and the call log.

## Configure a test trunk

Use a test trunk that can make and take calls. Configure the trunk's own DIDs, a test destination and the caller ID to present in international form. The runner needs its own API token file and settings file, readable only by the server's user. The settings file is realnet/settings.json under the data directory by default. See the [settings and token permissions](https://github.com/neo-stk/neopbx/blob/main/docs/real-network-test.md#the-settings-file) for the full setup.

The runner adds temporary test extensions and a rule, changes the test number's destination, then restores the settings and removes what it added. Every real call counts against the configured daily cap. The test only dials allowed destinations and checks 110 and 112 through a dry run.

## Run the checks

On the test server, check the configuration and decision first without placing the test call.

```bash
neopbx-server realnet run --dry-run
```

Then run the test call.

```bash
neopbx-server realnet run
```

Read the last result and today's call count.

```bash
neopbx-server realnet status
```

## Probe a generic trunk

The probe tries caller ID formats and ways to read the incoming called number. It calls the trunk's own test number and counts each attempt against the daily cap. It restores the trunk's settings afterwards unless you run it with `--apply`. The result reports the setting that worked and masks telephone numbers and logins.

```bash
neopbx-server realnet probe
```
