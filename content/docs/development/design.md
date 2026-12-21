---
title: Design
description: The design rules NeoPBX's console, web caller and apps follow: NeoDesk's tokens, components, icons, layout and dialogs, and the words.
order: 1
related: /docs/project/neodesk-and-asterisk
icon: palette
---

These pages are for people who work on NeoPBX's web console, its web caller
or its apps. NeoPBX and NeoDesk share one web UI,
[neo-stk/ui](https://github.com/neo-stk/ui), so both products look and
work the same. NeoPBX loads it as the git submodule `web-ui/kit`: the tokens
are in `web-ui/kit/src/lib/styles/tokens.css` and the components in
`web-ui/kit/src/lib/ui/`. A change to them goes into neo-stk/ui first, then
NeoPBX moves the submodule. The logo and its colours are on the
[brand page](/brand/).

- [Design tokens](/docs/development/design/tokens): colours, type, space,
  shape, motion and the sizes of controls.
- [Components](/docs/development/design/components): the building blocks of
  every page and which one to use for what.
- [Icons](/docs/development/design/icons): Material Symbols Outlined, one icon
  per meaning.
- [Layout and dialogs](/docs/development/design/layout): the page frame,
  spacing, and when to use a dialog or a sheet.
- [Writing for the interface](/docs/development/design/writing): the rules for
  labels and messages, and the words to use.
- [Accessibility](/docs/development/design/accessibility): the rules, the
  components that keep them, and how to test.

## Rules for every screen

- Sentence case everywhere. No upper-case, letter-spaced labels.
- No pills, badges or chips, and no cards inside cards. Plain text on the
  background, rules between rows.
- No gradients, blur, glow or shadows. Things that float, such as menus and
  dialogs, have a thin line around them.
- Corners of 4 px on everything that has one, buttons and fields included.
- One primary action per view, filled. Everything else is a text button in
  blue or a link, so it reads as something to press.
- One field style: inputs, selects and search fields are outlined in the same
  way everywhere.
- Monospace only for what people copy: commands, IDs, addresses.
- One column, one left edge.
- No fake interface and no filler pictures. Show the console with a real
  screenshot.
