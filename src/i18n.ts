// The site's languages and the words of the frame around the pages.
//
// English is the default and lives at the root (/docs/...). Another language lives under
// its prefix (/de/docs/...) and gets pages only for the docs files that exist in
// content/<code>/docs. Until a language has files there, the build writes no page for it,
// and its strings below may stay empty. Once it has pages, every string must be there,
// or the build fails.

export interface Locale {
	/** The language code, also used for <html lang> and hreflang */
	code: string;
	/** The name of the language in that language, for the language switch */
	label: string;
	/** The path in front of every address in this language: '' for the default, '/de' for German */
	prefix: string;
	/** The Formats locale: how dates, numbers and sizes are written (src/format.ts) */
	formats: string;
	/** The og:locale value */
	ogLocale: string;
	default?: boolean;
}

export const LOCALES: Locale[] = [
	{ code: 'en', label: 'English', prefix: '', formats: 'en-GB', ogLocale: 'en_US', default: true },
	{ code: 'de', label: 'Deutsch', prefix: '/de', formats: 'de-DE', ogLocale: 'de_DE' }
];
export const DEFAULT_LOCALE = LOCALES.find((l) => l.default)!;
export const localeOf = (code: string) => LOCALES.find((l) => l.code === code) ?? DEFAULT_LOCALE;
/** The locale an address in the built site belongs to, from its first folder. */
export const localeOfPath = (urlPath: string) => LOCALES.find((l) => l.prefix && (urlPath === l.prefix || urlPath.startsWith(`${l.prefix}/`))) ?? DEFAULT_LOCALE;

export interface Strings {
	skip: string;
	menu: string;
	/** The button that opens the docs' sidebar on narrow screens */
	contents: string;
	close: string;
	docs: string;
	documentation: string;
	searchDocs: string;
	searchKey: string;
	searchHint: string;
	results: string;
	site: string;
	more: string;
	language: string;
	onThisPage: string;
	/** The name of the breadcrumb above a docs page */
	breadcrumb: string;
	updated: string;
	copyMarkdown: string;
	/** The name of the copy-link icon next to a heading: "Copy link to this section: {title}" */
	linkToSection: string;
	/** What screen readers hear after the icon next to a heading copied the section's address */
	linkCopied: string;
	copied: string;
	/** What a copy button says when the browser didn't let it copy */
	copyFailed: string;
	editOnGitHub: string;
	previous: string;
	next: string;
	previousIn: string;
	nextIn: string;
	pager: string;
	home: string;
	/** "{name} documentation", the title of the docs index */
	docsTitle: string;
	/** "{title} - {name} docs", the title of every other docs page */
	pageTitle: string;
	docsLead: string;
	/** Appended to the lead of the docs index when there is a release; {version} is replaced */
	writtenFor: string;
	docsDescription: string;
	notFound: string;
	notFoundLead: string;
	/** On the old address of a renamed page; {page} is the link to the new one */
	redirectNote: string;
	notFoundDescription: string;
	notFoundTitle: string;
	goToDocs: string;
	/** What NeoPBX is, while there is no full release (a release candidate is not one) */
	footer: string;
	/** The same once there is a full release */
	footerReleased: string;
	madeInEu: string;
	/** The footer's groups of links: the docs, the project's places, the legal pages */
	footDocs: string;
	footProject: string;
	footLegal: string;
	changelog: string;
	/** The footer's link to the brand page */
	brand: string;
	/** The header's and footer's links to the docs sections */
	project: string;
	development: string;
	/** The header's link to the download page */
	download: string;
	note: string;
	warning: string;
	/** The copy button of a code block, its label for screen readers, and what it says after a copy */
	copy: string;
	copyCode: string;
	/** The hidden name of an empty first header cell, over a table's row labels */
	tableTopic: string;
	/** Hidden words after a screenshot's description in its link: ", full size" */
	fullSize: string;
	/** The labels under a screenshot shown in light and dark side by side */
	lightTheme: string;
	darkTheme: string;
	/** The names of a code block, a command's output and a table a reader can scroll sideways */
	codeBlock: string;
	outputBlock: string;
	tableBlock: string;
	/** "{name} home", the logo's label */
	homeLabel: string;
	/** After the star count on the header's GitHub button, for screen readers: "9 stars", "1 star" */
	stars: string;
	star: string;
	/** "{count} results", under the search field */
	resultsCount: string;
	/** "Nothing found for "{query}". ...", under the search field */
	nothingFound: string;
	searchFailed: string;
	/** The heading over a page's related pages */
	seeAlso: string;
	/** The page that lists every docs page, the search without scripts */
	allPages: string;
	allPagesLead: string;
	allPagesDescription: string;
	/** The lines at the top of a page's Markdown copy: "Source: <address>" and "Last updated: <date>" */
	source: string;
	lastUpdated: string;
	/** Section labels, intros and descriptions; the default language takes them from site.config.ts */
	sections?: Record<string, { label: string; intro: string; description?: string }>;
}

export const STRINGS: Record<string, Partial<Strings>> = {
	en: {
		skip: 'Skip to the content',
		menu: 'Menu',
		contents: 'Contents',
		close: 'Close',
		docs: 'Docs',
		documentation: 'Documentation',
		searchDocs: 'Search the docs',
		searchKey: 'Ctrl K',
		searchHint: 'Type to search pages, sections, commands and settings.',
		results: 'Results',
		site: 'Site',
		more: 'More',
		language: 'Language',
		onThisPage: 'On this page',
		updated: 'Updated',
		copyMarkdown: 'Copy as Markdown',
		breadcrumb: 'Breadcrumb',
		copied: 'Copied',
		copyFailed: "Couldn't copy",
		linkToSection: 'Copy link to this section: {title}',
		linkCopied: 'Link copied',
		editOnGitHub: 'Edit on GitHub',
		previous: 'Previous',
		next: 'Next',
		previousIn: 'Previous in {section}',
		nextIn: 'Next in {section}',
		pager: 'Previous and next page',
		home: 'Home',
		docsTitle: '{name} documentation',
		pageTitle: '{title} - {name} docs',
		docsLead: 'Install a development build, set up the phone system or use the web caller. Find server guides, commands and API routes below.',
		writtenFor: 'Written for version {version}.',
		docsDescription: 'Install a NeoPBX development build and find guides for calling, the web caller, account access, the server, commands and API.',
		notFound: 'Page not found',
		notFoundTitle: 'The part you wanted is missing',
		notFoundLead: 'Page not found (404). The link may be mistyped, or the page has moved.',
		redirectNote: 'This page has moved: {page}.',
		notFoundDescription: 'There is no page at this address.',
		goToDocs: 'Go to the documentation',
		footer: 'NeoPBX is a phone system you run yourself, on Asterisk. Open source under AGPL-3.0, in development.',
		footerReleased: 'NeoPBX is a phone system you run yourself, on Asterisk. Open source under AGPL-3.0.',
		madeInEu: 'Made in the EU',
		footDocs: 'Docs',
		footProject: 'Project',
		footLegal: 'Legal',
		changelog: 'Changelog',
		brand: 'Brand and logo',
		project: 'The project',
		development: 'Development',
		download: 'Download',
		note: 'Note',
		warning: 'Warning',
		copy: 'Copy',
		copyCode: 'Copy this code',
		tableTopic: 'Topic',
		fullSize: ', full size',
		lightTheme: 'Light',
		darkTheme: 'Dark',
		codeBlock: 'Code',
		outputBlock: 'Output',
		tableBlock: 'Table',
		homeLabel: '{name} home',
		stars: 'stars',
		star: 'star',
		resultsCount: '{count} results',
		nothingFound: 'Nothing found for "{query}". Try fewer or other words.',
		searchFailed: 'The search index could not be loaded.',
		seeAlso: 'See also',
		allPages: 'All pages',
		allPagesLead: 'Every page of the docs, by section.',
		allPagesDescription: 'Every page of the NeoPBX docs in one list, by section.',
		source: 'Source',
		lastUpdated: 'Last updated'
	},
	de: {
		skip: 'Zum Inhalt springen',
		menu: 'Menü',
		contents: 'Inhalt',
		close: 'Schließen',
		docs: 'Doku',
		documentation: 'Dokumentation',
		searchDocs: 'Doku durchsuchen',
		searchKey: 'Strg K',
		searchHint: 'Durchsucht Seiten, Abschnitte, Befehle und Einstellungen.',
		results: 'Ergebnisse',
		site: 'Website',
		more: 'Mehr',
		language: 'Sprache',
		onThisPage: 'Auf dieser Seite',
		updated: 'Geändert am',
		copyMarkdown: 'Als Markdown kopieren',
		breadcrumb: 'Navigationspfad',
		copied: 'Kopiert',
		copyFailed: 'Kopieren fehlgeschlagen',
		linkToSection: 'Link zu diesem Abschnitt kopieren: {title}',
		linkCopied: 'Link kopiert',
		editOnGitHub: 'Auf GitHub bearbeiten',
		previous: 'Zurück',
		next: 'Weiter',
		previousIn: 'Zurück: {section}',
		nextIn: 'Weiter: {section}',
		pager: 'Vorherige und nächste Seite',
		home: 'Startseite',
		docsTitle: '{name}-Dokumentation',
		pageTitle: '{title} - {name}-Doku',
		docsLead: 'Installiere einen Entwicklungsstand, richte die Telefonanlage ein oder nutze das Web-Telefon. Unten findest du Serveranleitungen, Befehle und API-Routen.',
		writtenFor: 'Geschrieben für Version {version}.',
		docsDescription: 'Installiere einen NeoPBX-Entwicklungsstand und finde Anleitungen zu Telefonie, Web-Telefon, Konten, Server, Befehlen und API.',
		notFound: 'Seite nicht gefunden',
		notFoundTitle: 'Der Teil, den du suchst, fehlt',
		notFoundLead: 'Seite nicht gefunden (404). Vielleicht ist der Link falsch geschrieben, oder die Seite ist umgezogen.',
		redirectNote: 'Diese Seite ist umgezogen: {page}.',
		notFoundDescription: 'Unter dieser Adresse gibt es keine Seite.',
		goToDocs: 'Zur Dokumentation',
		footer: 'NeoPBX ist eine Telefonanlage, die du selbst betreibst, auf Basis von Asterisk. Open Source unter der AGPL-3.0, in Entwicklung.',
		footerReleased: 'NeoPBX ist eine Telefonanlage, die du selbst betreibst, auf Basis von Asterisk. Open Source unter der AGPL-3.0.',
		madeInEu: 'Made in the EU',
		footDocs: 'Doku',
		footProject: 'Projekt',
		footLegal: 'Rechtliches',
		changelog: 'Changelog',
		brand: 'Logo und Marke',
		project: 'Das Projekt',
		development: 'Entwicklung',
		download: 'Download',
		note: 'Hinweis',
		warning: 'Achtung',
		copy: 'Kopieren',
		copyCode: 'Diesen Code kopieren',
		tableTopic: 'Thema',
		fullSize: ', in voller Größe',
		lightTheme: 'Hell',
		darkTheme: 'Dunkel',
		codeBlock: 'Code',
		outputBlock: 'Ausgabe',
		tableBlock: 'Tabelle',
		homeLabel: '{name} Startseite',
		stars: 'Sterne',
		star: 'Stern',
		resultsCount: '{count} Ergebnisse',
		nothingFound: 'Nichts gefunden für „{query}“. Versuch es mit weniger oder anderen Wörtern.',
		searchFailed: 'Der Suchindex ließ sich nicht laden.',
		seeAlso: 'Siehe auch',
		allPages: 'Alle Seiten',
		allPagesLead: 'Jede Seite der Doku, nach Abschnitten.',
		allPagesDescription: 'Jede Seite der NeoPBX-Doku in einer Liste, nach Abschnitten.',
		source: 'Quelle',
		lastUpdated: 'Zuletzt geändert',
		sections: {
			'getting-started': {
				label: 'Erste Schritte',
				intro: 'NeoPBX ist noch nicht veröffentlicht. Installiere einen Entwicklungsstand und melde dich in der Konsole an.'
			},
			administration: {
				label: 'Verwaltung',
				intro: 'Finde dich in der Konsole zurecht, verwalte den Zugang und prüfe, was sich geändert hat.'
			},
			'phone-system': {
				label: 'Telefonanlage',
				intro: 'Richte Nebenstellen, SIP-Trunks und Anrufwege ein. Verwalte Gruppen, Warteschlangen und Bürozeiten und prüfe Anrufe in der Konsole.'
			},
			'web-caller': {
				label: 'Web-Telefon',
				intro: 'Telefoniere im Browser, finde Kontakte, richte Benachrichtigungen ein und installiere das Telefon als Web-App.'
			},
			server: {
				label: 'Serverbetrieb',
				intro: 'Richte Asterisk, HTTPS und Sicherungen ein, provisioniere Tischtelefone und betreibe NeoPBX mit Docker, nativ unter Linux oder auf Kubernetes.'
			},
			project: {
				label: 'Das Projekt',
				intro: 'Was NeoPBX ist und wo es steht: die Lizenz, wie es mit NeoDesk und mit Asterisk zusammenhängt und wie du die Arbeit verfolgst.'
			},
			'command-line': {
				label: 'Kommandozeile',
				intro: 'Richte die Kommandozeile neopbx ein und schlage Befehle, Flags und API-Routen nach.'
			},
			development: {
				label: 'Entwicklung',
				intro: 'Lies die Designregeln der Web-Konsole, finde die Ports des Servers oder schlage eine Route in der API-Referenz nach.'
			}
		}
	}
};

const KEYS = Object.keys(STRINGS.en) as (keyof Strings)[];

/** The strings a language still lacks; empty when it has them all. */
export function missingStrings(code: string, sectionSlugs: string[]): string[] {
	const have = STRINGS[code] ?? {};
	const missing: string[] = KEYS.filter((k) => !have[k]);
	if (code !== DEFAULT_LOCALE.code) for (const s of sectionSlugs) if (!have.sections?.[s]) missing.push(`sections.${s}`);
	return missing;
}

/** The strings of a language. Only call it for a language that has them all. */
export const stringsOf = (code: string) => ({ ...STRINGS.en, ...STRINGS[code] }) as Strings;

/** A string with {name} parts filled in. */
export const fill = (s: string, values: Record<string, string>) => s.replace(/\{(\w+)\}/g, (m, k: string) => values[k] ?? m);
