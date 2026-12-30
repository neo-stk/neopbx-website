---
title: Fax problems
description: What each reason a fax failed means and what to do about it, and the refusals you see before a fax is sent.
order: 2
icon: warning
---

A fax that failed or waits for another try shows its reason in the list, in the delivery report mail and in `neopbx fax show`. Find the reason below.

## Before a fax is sent

The sender checks the number and the file while you fill it in, so these show before anything is dialled:

| The message | What to do |
|---|---|
| Your extension may not call this number, so it cannot get a fax from you. Ask an administrator. | Your outbound rules, call barring or blocked numbers refuse it. An admin changes the rules. |
| No line reaches this number. Check the number, or ask an administrator. | No outbound rule covers the number, or it does not exist. |
| Faxes never go to emergency numbers. Call the number instead. | Call it. |
| Faxes never go to help lines. Call the number instead. | Call it. |
| This internal number is not a fax box. Enter a fax number. | Enter an outside fax number, or the internal number of another fax box. |
| This is the box's own number. Enter the recipient's fax number. | Enter the recipient's number. |

A file can be refused as too large, as having too many pages, as a type the server does not read, or as unreadable. The limits are under [Fax settings and limits](/docs/phone-system/fax/settings#limits).

## Reasons a fax failed

NeoPBX tries a fax again by itself when the reason may pass. "Tried again" says which.

| Reason | Tried again | What to do |
|---|---|---|
| The line was busy. | Yes | Nothing; if every try was busy, send it again later. |
| Nobody answered. | Yes | Check that the recipient's fax machine is on. |
| The number could not be reached. | Yes | Check the number. |
| No trunk could take the call. | Yes | Every line refused the call. Check the [trunks](/docs/phone-system/trunks). |
| A call limit of the sender's extension is reached. | Yes | The sender had too many outside calls at once, or no outside minutes left for the day. Wait, or have an administrator raise the limit under **Settings** → **Sign-in and security**, **Limits of outside calls**. The minutes per day are under **More call limits**. |
| The number did not answer as a fax machine. | No | A person or a voice menu answered. Ask the recipient for their fax number. |
| The fax machines could not agree on how to send. | Yes | If it repeats, turn off T.38 or lower the highest speed in the [fax settings](/docs/phone-system/fax/settings). |
| The line dropped at page 3. | Yes | The pages before went through. Send it again if a later try fails too. |
| The pages did not get through cleanly. | Yes | Lower the highest speed, or keep error correction on. |
| The fax took too long. | Yes | A fax may run one hour. Split a very long document. |
| The server restarted while the fax ran. | Yes | Nothing. The server restarted before the fax's call was placed. |
| The server restarted during this fax, so it may have reached the recipient. Check with them before you send it again. | No | The call had been placed, so the fax may have arrived. Ask the recipient; if it did not arrive, choose **Send again**. |
| The fax document could not be read. | No | Send the file again; if it fails again, print it to PDF first. |
| The sender has no extension. | No | The sender needs an extension to send. |
| The sender may no longer send from this box. | No | The sender lost access to the box or was disabled after the fax was queued. |
| The fax machines could not finish the fax. | Yes | Anything else Asterisk reported; `neopbx fax show <id>` shows its words under `detail`. |

After the last try a fax stays failed. **Send again** sends it whole with a new set of tries. It is refused when the sender could not send it now: when they have no extension any more, or may no longer send from the box. **Cancel** stays possible.

## Received faxes

| Reason | What it means |
|---|---|
| Not every page arrived. | The fax broke off. The pages that arrived are in the box; ask the sender to send it again. |
| No page arrived. | The call broke off before the first page arrived whole. |
| The fax was too large to keep. | The fax broke the limits for received faxes: 200 pages or about 67 MB. |

A call that only sounded like a fax brings no fax at all. It shows as "Missed call, sounded like a fax machine" in the call lists of the people whose phones rang; see [How fax detection works](/docs/phone-system/fax/detection#when-the-detection-was-wrong).

## A number does not take faxes

- Check that the number listens, in the console or with:

  ```bash
  neopbx fax detection-list
  ```

- The console says under the number when the line's last calls never reached it. Then the provider sends the called number in a place the line does not read, or a number of a block is not entered. Enter the number, or let the line listen for numbers not entered.
- The fax machine sends no calling tone. The person who answers selects **Take as fax**.

## A fax shows no pages while it runs

The page counter comes from Asterisk's manager interface. With `NEOPBX_ASTERISK_AMI_PORT=0`, faxes still run and show their stages, but no page until they end.
