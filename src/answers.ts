// Short, direct answers to the questions people ask most, in each language. The home
// page shows them under "Questions" with FAQPage structured data, and llms.txt has the
// English ones. Every answer is true of the project as it is today; each ends with the
// page that has the details. Links name docs pages by their logical address (/docs/...).
//
// An answer is plain text with [links](/docs/...) and `code`.

import { esc } from './brand-shared.ts';

export interface Answer {
	q: string;
	a: string;
}

export const ANSWERS: Record<string, Answer[]> = {
	en: [
		{
			q: 'What is NeoPBX?',
			a: 'A phone system for your company that runs on your own server. You set it up in the browser and make calls there, in the apps or on a desk phone. If you like to script things, there is an API and a command line too. See [Install NeoPBX](/docs/getting-started/install).'
		},
		{
			q: 'Can I use NeoPBX already?',
			a: 'Yes. You can install it on Debian or Ubuntu with one command, or start a ready-made virtual machine. See [Install NeoPBX](/docs/getting-started/install).'
		},
		{
			q: 'How does NeoPBX relate to NeoDesk and Asterisk?',
			a: 'The people behind NeoDesk also make NeoPBX, but you can use one without the other. Asterisk is the phone engine inside NeoPBX. It comes with the installation, so you don\'t have to set it up yourself. See [NeoDesk and Asterisk](/docs/project/neodesk-and-asterisk).'
		},
		{
			q: 'Which licence does NeoPBX have?',
			a: 'The GNU Affero General Public License, version 3 (AGPL-3.0), like NeoDesk. See [Licence](/docs/project/license).'
		}
	],
	de: [
		{
			q: 'Was ist NeoPBX?',
			a: 'Eine Telefonanlage für deine Firma, die auf deinem eigenen Server läuft. Du richtest sie im Browser ein und telefonierst dort, in den Apps oder am Tischtelefon. Wenn du gern Skripte schreibst, gibt es auch eine API und eine Kommandozeile. Mehr unter [NeoPBX installieren](/docs/getting-started/install).'
		},
		{
			q: 'Kann ich NeoPBX schon nutzen?',
			a: 'Ja. Du kannst es mit einem Befehl auf Debian oder Ubuntu installieren oder eine fertige virtuelle Maschine starten. Mehr unter [NeoPBX installieren](/docs/getting-started/install).'
		},
		{
			q: 'Wie hängt NeoPBX mit NeoDesk und Asterisk zusammen?',
			a: 'Die Leute hinter NeoDesk machen auch NeoPBX, aber du kannst das eine ohne das andere nutzen. Asterisk ist die Telefontechnik in NeoPBX. Es wird mitinstalliert, du musst es also nicht selbst einrichten. Mehr unter [NeoDesk und Asterisk](/docs/project/neodesk-and-asterisk).'
		},
		{
			q: 'Unter welcher Lizenz steht NeoPBX?',
			a: 'Unter der GNU Affero General Public License, Version 3 (AGPL-3.0), wie NeoDesk. Mehr unter [Lizenz](/docs/project/license).'
		}
	]
};

/** The answers of a language. */
export function answersOf(code: string): Answer[] {
	return ANSWERS[code] ?? ANSWERS.en;
}

/** An answer as HTML; `href` turns a link's address into the one a visitor uses. */
export function answerHtml(a: string, href: (p: string) => string) {
	return esc(a)
		.replace(/`([^`]+)`/g, '<code>$1</code>')
		.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, text: string, p: string) => `<a class="teal" href="${esc(href(p.replace(/&amp;/g, '&')))}"${/^https?:/.test(p) ? ' rel="noopener"' : ''}>${text}</a>`);
}

/** An answer as plain text, for structured data. */
export const answerText = (a: string) => a.replace(/`([^`]+)`/g, '$1').replace(/\[([^\]]+)\]\([^)\s]+\)/g, '$1');

/** An answer as Markdown with absolute links, for llms.txt; `href` gives a link's address. */
export const answerMarkdown = (a: string, href: (p: string) => string) => a.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, text: string, p: string) => `[${text}](${href(p)})`);
