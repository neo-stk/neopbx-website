---
title: Print received faxes
description: Have a fax box print every fax it receives on a network printer, and what happens when the printer is off or out of paper.
order: 7
icon: receipt_long
---

A fax box can print each fax it receives. The fax stays in the box and goes out by mail as before.

## Add a printer

Nearly every network printer of the last ten years works: it needs IPP, which printer makers often call AirPrint or IPP Everywhere.

1. Open **Settings**, **Mail and fax** and select **Add printer** under **Printers**.
2. Pick your printer from the list, or enter its name or IP address. The server finds the rest itself.
3. Select **Print test page** in the printer's menu. The line below says how it went.

Under **More** you set a name, both sides, the number of copies, and a user name and password if the printer asks for them. With several companies on one server, a printer can belong to one department.

On the command line, put the printer's name or IP address in place of `<printer-address>`:

```bash
neopbx fax printer-add --address <printer-address> --name Office
neopbx fax printer-test 1
```

The list is empty when the server's network carries no announcements of printers, for example in a data centre or when NeoPBX runs in Docker. Enter the address then. The server must be able to reach the printer: from a data centre that takes a VPN to your office, or [a computer in the office that prints for it](/docs/phone-system/fax/print-through-a-computer). CUPS on the server itself works on port 631; NeoPBX takes no other port of the server.

## Choose the printer for a box

Open the box under **Supervisor**, **Calls**, **Fax boxes** and choose the printer under **Print received faxes**. **Don't print** is the default.

## Print a single fax

**Print** on an open fax prints it on its box's printer, received or sent, for everyone who may read it. The web caller and the apps have it too, or use `neopbx fax print 17`. An API token needs `fax.send` for it. Each person can print 20 faxes in five minutes. When there is more than one printer, the fax's menu has **Print on another printer**.

## When the printer does not print

The fax waits and prints by itself once the printer is ready again, for up to two weeks. The open fax and the printer's row say what is wrong. After two minutes **Admin home** says so too.

| The message | What to do |
|---|---|
| The printer is off or cannot be reached. | Switch it on. If it is on, its IP address may have changed: give it a fixed one, or enter its name. |
| The printer is out of paper. Paper is stuck in the printer. A cover of the printer is open. The printer is out of toner or ink. | Take care of it at the printer. The fax follows by itself. |
| The printer shows a new certificate. | If you changed or reset the printer, select **Trust new certificate**. Otherwise find out what answers at its address first. |
| The printer refuses the login. | Enter the user name and password again. |
| The printer takes the password only without encryption. | Turn on IPPS or HTTPS at the printer. If it has neither and you trust the network, put `ipp://` in front of its address and enter the password again. |
| Somebody cancelled it at the printer. | Select **Print again** if you need it. |
| May have been printed. Look there before you print it again. | The printer was switched off in the middle, so nobody knows whether the fax came out. Look at the printer, then select **Print again** if it is missing. |

A fax page much longer than the paper comes out on several sheets.

Every fax comes out once, also when the server restarts in the middle. Deleting a fax also stops its print.
