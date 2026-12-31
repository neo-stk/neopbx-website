---
title: Contacts and phonebooks
description: Find colleagues, add phonebook contacts and import a CSV or vCard file.
order: 2
icon: menu_book
---

Open **People** in the web caller. **Team** shows the colleagues you may see and whether they're free, ringing or on a call. **Contacts** has the people from your phonebooks.

![The contacts in the web caller with the page of Sophie Albers](shot:web-caller-contacts)

Select somebody to open their page. You can call each of their numbers from there, write to them, send them a fax if they have a fax number, and see under **Recent** what you had to do with them. The star next to a colleague's name puts them at the top of the team list. If your administrator allows it, you can also [pick up a call](/docs/phone-system/presence#pick-up-a-call) that rings at a colleague's phone.

## Choose a phonebook

**Contacts** shows both phonebooks in one list. **More actions** above the list narrows it to **Personal**, which only you can see, or **Company**, which has the books of departments you can see. You can change those books if your permissions allow it.

Select **New contact** and enter a person's name or a company and at least one number. You can save one number per type, such as work or mobile. To change a contact, open it and select **Edit**. If you want a number of your own for a colleague, choose **Save contact** in the menu beside the star.

The field at the top and the transfer search use both phonebooks. For an outside caller, NeoPBX looks for the number in your personal book first, then in the company book. A contact you save or change shows its name in **Calls** at once, also on calls from before.

## Find contacts in your CRM

If your company has set up a [lookup provider](/docs/administration/lookup-providers) and you may search it, type a name into **Name or number** at the top. Its contacts appear there with their system's name. Call them right away, or open their page to see what the other system knows.

![A search in the web caller that found a person in NeoDesk](shot:lookup-search)

When a number nobody knows calls you, select **Add to contacts** in the large view of the call, or later on the caller's page under **Calls**. Save the caller in a phonebook, or in the other system if it takes new contacts.

## Import or export contacts

Choose **Personal** or **Company** under **More actions**, then **Import…** in the same menu. Choose a UTF-8 vCard file or a CSV file with a header row. The importer accepts the NeoPBX and 3CX CSV column names. You can import up to 1,000 contacts per file. NeoPBX skips duplicate numbers in that book and reports any rows it could not import. **Export as CSV** and **Export as vCard** are in that menu too.

## Manage the company phonebooks

If you may change a company phonebook, open **People** in the console and choose **Phonebook**. Search the contacts of all departments or pick one department. Select a row to change the contact, or tick several and choose **Delete…** to remove them together. **More** has the import and export.

![The phonebook page with the contacts of two departments](shot:phonebook-console)

## Recognise callers whose number arrives in another form

Some lines send a caller's number incomplete or with another country code, so no contact matches it. Under **More**, open **Phonebook settings** and set **Recognise callers by** to the last 5 to 15 digits. NeoPBX still looks for the whole number first. If different numbers end in the same digits, it shows no name. The same settings choose whether lists are sorted by last name, first name or company. They apply to the whole server and need the permission to change server settings.

## Hide an extension from colleagues

Turn on **Hide in the phonebook** in an extension's settings, for example for a lift phone or a test device. Colleagues no longer find it in the web caller, the phone app or a new chat. It can still be called, and administrators still see it.
