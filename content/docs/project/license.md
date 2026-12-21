---
title: Licence
description: NeoPBX is free software under the AGPL-3.0. What the licence allows, the code NeoPBX takes from NeoDesk, and where Asterisk stands.
order: 1
related: /docs/project/neodesk-and-asterisk
icon: gavel
---

NeoPBX is free software under the GNU Affero General Public License, version 3
or any later version (AGPL-3.0). The
[LICENSE file](https://github.com/neo-stk/neopbx/blob/main/LICENSE) in the
repository holds the full text, and
[NOTICE.md](https://github.com/neo-stk/neopbx/blob/main/NOTICE.md) holds the
notices this page sums up. Where they differ from this page, the files count.
None of this is legal advice.

## AGPL-3.0

- You may use, change and run NeoPBX, for personal or commercial purposes.
- If you change NeoPBX and run it as a network service, the AGPL requires you
  to make your changes available to the people who use that service.
- The licence covers the code in the
  [neo-stk/neopbx](https://github.com/neo-stk/neopbx) repository.

## Enterprise features and licence keys

All of NeoPBX's source code is in the repository under the AGPL-3.0. That
includes enterprise features: features a server switches on only with a licence
key. Their code is public and under the same licence as everything else, and
there is no second edition with closed code.

Licence keys are sold by the company that runs the project, named in the
[imprint](https://neopbx.org/imprint/). No key is on sale yet, and no server
can open a feature that needs one.

## Name and logo

The name NeoPBX and its logo are not covered by the AGPL-3.0. The
[trademark policy](https://github.com/neo-stk/neopbx/blob/main/TRADEMARKS.md) says what you may use them for: an unchanged official
release keeps the name, a changed version needs another name and logo.

## Contributions

Contributors keep the copyright in what they contribute and sign a
[Contributor License Agreement](https://github.com/neo-stk/cla/blob/main/CLA.md), so that their work can be licensed under
other terms than the AGPL-3.0 too. A bot asks for the signature on the first
pull request; one signature covers every repository of the neo-stk
organisation.
[CONTRIBUTING.md](https://github.com/neo-stk/neopbx/blob/main/CONTRIBUTING.md)
has the steps.

## Code taken from NeoDesk

Parts of NeoPBX are copies of code from
[NeoDesk](https://github.com/neo-stk/neodesk), which is under the AGPL-3.0
too. Every folder that holds copied code has an `UPSTREAM.md` that names the
NeoDesk commit it was copied from and what was changed. NOTICE.md names where
NeoDesk's own code comes from and who holds its copyright.

## Asterisk

NeoPBX runs [Asterisk](https://www.asterisk.org), which is under the GPL-2.0,
as a separate program and talks to it over its network interfaces. Asterisk is
not part of the NeoPBX server binary.
