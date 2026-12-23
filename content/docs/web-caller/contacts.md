---
title: Contacts and phonebooks
description: Find colleagues, add phonebook contacts and import a CSV or vCard file.
order: 2
icon: menu_book
---

Open **Contacts** in the web caller. **Colleagues** shows visible extensions and whether they're free, ringing or on a call. You can call them, pick up a call if you have permission or add them to your favourites.

![The web caller's company phonebook with Fernhill IT contacts](shot:web-caller-contacts)

## Choose a phonebook

**Personal** is visible only to you. **Company** shows the books of departments you can see. You can change those books if your permissions allow it.

Select **Add contact** and enter a person's name or a company and at least one number. You can save one number per type, such as work or mobile. The dial pad and transfer search use both phonebooks. For an outside caller, NeoPBX looks for the number in your personal book first, then in the company book.

## Find contacts in your CRM

If your company has set up a [lookup provider](/docs/administration/lookup-providers) and you may search it, its contacts appear under their system's name when you search in **Contacts**. Call them from the list or open the contact in the other system. The search at the top of the window finds them too.

![A search in Contacts with a person found in NeoDesk](shot:lookup-search)

When a number nobody knows calls you, select **Add to contacts** on the call screen, or later in **Recent**. Save the caller in a phonebook, or in the other system if it takes new contacts.

## Import or export contacts

Open **Personal** or **Company** and select **Import…**. Choose a UTF-8 vCard file or a CSV file with a header row. The importer accepts the NeoPBX and 3CX CSV column names. You can import up to 1,000 contacts per file. NeoPBX skips duplicate numbers in that book and reports any rows it could not import. You can export the book as CSV or vCard.

## Manage the company phonebooks

If you may change a company phonebook, open **People** in the console and choose **Phonebook**. Search the contacts of all departments or pick one department. Select a row to change the contact, or tick several and choose **Delete…** to remove them together. **More** has the import and export.

![The phonebook page with the contacts of two departments](shot:phonebook-console)

## Recognise callers whose number arrives in another form

Some lines send a caller's number incomplete or with another country code, so no contact matches it. Under **More**, open **Phonebook settings** and set **Recognise callers by** to the last 5 to 15 digits. NeoPBX still looks for the whole number first. If different numbers end in the same digits, it shows no name. The same settings choose whether lists are sorted by last name, first name or company. They apply to the whole server and need the permission to change server settings.

## Hide an extension from colleagues

Turn on **Hide in the phonebook** in an extension's settings, for example for a lift phone or a test device. Colleagues no longer find it in the web caller, the phone app or a new chat. It can still be called, and administrators still see it.
