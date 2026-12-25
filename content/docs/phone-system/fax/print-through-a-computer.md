---
title: Print faxes through a computer
description: When the server cannot reach your printer, a computer in the office with the NeoPBX desktop app prints the received faxes.
order: 8
icon: receipt_long
---

A server in a data centre does not reach the printer in your office. A computer that does can print for it: the new NeoPBX desktop app on Windows, macOS or Linux takes the faxes and prints them on that computer's printers. If the server reaches the printer itself, [add the printer to the server](/docs/phone-system/fax/printing) instead; then no computer has to be on.

## Set it up

You need an account that may edit fax boxes or change the server's settings.

1. On the computer, open **Settings** in the app, then **Fax**, and turn on **Print received faxes on this computer's printers**. The switch is for the phone system and the account you are signed in with.
2. In the console, open the box under **Supervisor**, **Calls**, **Fax boxes** and choose one of the printers under **Print received faxes**. They carry the computer's name.

Leave the app running, in the tray is enough. If you use several phone systems in the app, keep this one open: the app gets faxes only from the one it shows. Under **Settings**, **Mail and fax**, **Printers** you can rename each printer and set both sides and copies. There is no test page for these printers: send a fax to the box to try it.

Printers that write files, such as Microsoft Print to PDF, and **NeoPBX Fax** itself are not offered.

## Who sees the faxes

Whoever uses that computer gets the pages of every box that prints there. The computer's own print system keeps a copy of a fax until it is printed, and longer if the computer is set to keep printed jobs. The audit log names the computer and the account for each fax.

With several companies on one server, the printers are for the boxes of the person's own company, unless the account may change the server's settings.

## When the computer is off

The fax waits for up to two weeks and prints once the computer is on and the app runs. Each fax is printed once, also when the app or the computer stopped in the middle.

After a day, **Admin home** says so. Everyone who may read the fax can open it and choose **Print on another printer**, also in the web caller and the apps. Look at the old printer first: the fax may have come out there before the computer went off.

| The message | What to do |
|---|---|
| The computer with this printer is off, or NeoPBX is not running on it. | Turn the computer on and open NeoPBX. |
| The computer no longer has this printer. | Connect it again, or choose another printer for the box. |
| May have been printed. Look there before you print it again. | The job was deleted at the computer, or something stopped in the middle. Look at the printer, then select **Print again** if the fax is missing. |
| An administrator removed a printer. | Turn the switch in the app off and on to offer it again. |

## Stop printing there

Turn the switch in the app off. The printers leave the list, their boxes print no more, and what still waits on the computer is not printed.

If the account that is signed in on the computer is deleted, its printers stay with their boxes, and **Admin home** says that they print no more faxes. Its notice opens the box: choose another printer there. If somebody else signs in on that computer and turns the switch on, their printers appear as new ones, and they get a fax only after one of them was chosen for a box.
