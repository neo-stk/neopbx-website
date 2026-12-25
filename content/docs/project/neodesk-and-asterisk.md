---
title: NeoDesk and Asterisk
description: How NeoPBX relates to NeoDesk, the remote desktop server from the same people, and to Asterisk, the telephony engine that carries its calls.
order: 2
related: /docs/project/license, /docs/development/design
icon: hub
---

NeoPBX stands next to two other projects: NeoDesk, whose look and code it
shares, and Asterisk, which carries its calls.

## NeoDesk

[NeoDesk](https://neode.sk) is a remote desktop server you run yourself, from
the same people as NeoPBX. NeoPBX is a product of its own, with its own
repository, server and console, and neither needs the other.

- **The same look and rules:** NeoPBX's web console is built from NeoDesk's
  components and follows NeoDesk's design rules, so both are operated the same
  way. The [design pages](/docs/development/design) describe those rules.
- **Copied, not shared:** NeoPBX copies NeoDesk's interface components and its
  general server code once, and each copied folder names the NeoDesk commit it
  came from. The two products don't depend on each other's code.
- **Working together:** They are linked through general parts that any
  other system can use too: a lookup that asks another system who a phone
  number belongs to, an API to place calls, webhooks for call events, and
  sign-in through the same OIDC provider. With the lookup, a caller's name comes
  from the people in NeoDesk.

## Asterisk

[Asterisk](https://www.asterisk.org) is an open-source telephony engine.
The Docker install uses NeoPBX’s Asterisk image for SIP and media.
NeoPBX writes the configuration, connects over the Asterisk REST Interface
(ARI) and handles calls in the server. Check the [link status](/docs/server/asterisk)
in the console.
