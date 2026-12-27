// The words of the home page in each language. src/home.html holds the layout, the
// styles and the script, and names each of these with {{t:key}}. A value is HTML: it may
// hold markup such as <span class="blue">, and must escape & and < itself. Links into
// the site start with {{PREFIX}}, which becomes /de for German.
//
// A language that has docs pages needs every key here, or the build fails.

export interface HomeStrings {
	/** <title>, at most 60 characters */
	title: string;
	/** The meta description, at most 155 characters */
	description: string;
	/** The description in the home page's structured data; English uses config.summary */
	summary?: string;
	heroTitle: string;
	heroLead: string;
	/** The primary button, to the repository on GitHub */
	download: string;
	readDocs: string;
	/** The link to the section on what NeoPBX will be */
	whatItIs: string;
	/** The alt text of the mark in the hero */
	markLabel: string;
	planTitle: string;
	planLead: string;
	factAsterisk: string;
	factInterfaces: string;
	factLanguages: string;
	factLicence: string;
	statusTitle: string;
	statusLead: string;
	statusBody: string;
	toDownload: string;
	familyTitle: string;
	familyLead: string;
	familyBody: string;
	/** The heading over the short answers (src/answers.ts) */
	questionsTitle: string;
	/** The link that skips the header */
	skip: string;
}

export const HOME: Record<string, Partial<HomeStrings>> = {
	en: {
		title: 'NeoPBX: a phone system you run yourself',
		description: 'NeoPBX is a phone system you run yourself, with an API, a command line and a web console, on top of Asterisk. Open source under AGPL-3.0.',
		heroTitle: 'A phone system you <span class="blue">run yourself</span>',
		heroLead: 'Calls, voicemail, faxes and conference rooms on your own server, on top of Asterisk. With a web console, a web caller and apps for Windows, Linux and Android.',
		download: 'Download',
		readDocs: 'Read the docs',
		whatItIs: 'What it is',
		markLabel: 'The NeoPBX mark: a rounded square and a circle that overlap, with a phone receiver cut out of the circle',
		planTitle: 'What NeoPBX <span class="lime">is</span>',
		planLead: 'A phone system for a company, on your own server. One API is behind the web console, the command line, the apps and your own scripts.',
		factAsterisk: '<b>On Asterisk:</b> NeoPBX ships its own pinned Asterisk build and talks to it over Asterisk\'s interfaces.',
		factInterfaces: '<b>API, command line and web console:</b> what you set up in the console, scripts can do too.',
		factLanguages: '<b>German and English first:</b> prompts in both languages, the German number plan and German provider templates. What differs by country is data, not code.',
		factLicence: '<b>Open source:</b> under AGPL-3.0, like NeoDesk.',
		statusTitle: 'Ready to <span class="teal">install</span>',
		statusLead: 'NeoPBX installs on Debian and Ubuntu with one command, with Docker or without. There is a VM image too.',
		statusBody: 'It checks for new versions by itself and updates from the web console.',
		toDownload: 'Go to the download',
		familyTitle: 'One family with <span class="blue">NeoDesk</span>',
		familyLead: 'NeoPBX is a product of its own, from the people behind NeoDesk, the remote desktop server. It uses NeoDesk\'s look and rules, so both feel the same.',
		familyBody: 'Neither needs the other. <a class="teal" href="{{PREFIX}}/docs/project/neodesk-and-asterisk/">NeoDesk and Asterisk</a> in the docs says how they work together.',
		questionsTitle: 'Questions',
		skip: 'Skip to the content'
	},
	de: {
		title: 'NeoPBX: eine Telefonanlage, die du selbst betreibst',
		description: 'NeoPBX ist eine Telefonanlage, die du selbst betreibst, mit API, Kommandozeile und Web-Konsole, auf Basis von Asterisk. Open Source unter der AGPL-3.0.',
		summary:
			'NeoPBX ist eine Telefonanlage, die du selbst betreibst: ein Go-Server mit Web-Konsole, Web-Telefon und Apps, auf Basis von Asterisk. Hinter der Web-Konsole, der Kommandozeile und den Apps steht dieselbe API. NeoPBX ist Open Source unter der AGPL-3.0.',
		heroTitle: 'Eine Telefonanlage, die du <span class="blue">selbst betreibst</span>',
		heroLead: 'Anrufe, Voicemail, Fax und Konferenzräume auf deinem eigenen Server, auf Basis von Asterisk. Mit Web-Konsole, Web-Telefon und Apps für Windows, Linux und Android.',
		download: 'Herunterladen',
		readDocs: 'Zur Doku',
		whatItIs: 'Was es ist',
		markLabel: 'Das Zeichen von NeoPBX: ein abgerundetes Quadrat und ein Kreis, die sich überlappen, mit einem Telefonhörer, der aus dem Kreis ausgeschnitten ist',
		planTitle: 'Was NeoPBX <span class="lime">ist</span>',
		planLead: 'Eine Telefonanlage für eine Firma, auf deinem eigenen Server. Hinter der Web-Konsole, der Kommandozeile, den Apps und deinen eigenen Skripten steht dieselbe API.',
		factAsterisk: '<b>Auf Basis von Asterisk:</b> NeoPBX bringt einen eigenen, fest eingestellten Asterisk-Build mit und spricht über dessen Schnittstellen mit ihm.',
		factInterfaces: '<b>API, Kommandozeile und Web-Konsole:</b> Was du in der Konsole einrichtest, können auch Skripte.',
		factLanguages: '<b>Zuerst Deutsch und Englisch:</b> Ansagen in beiden Sprachen, der deutsche Rufnummernplan und Vorlagen für deutsche Anbieter. Was von Land zu Land anders ist, sind Daten, kein Code.',
		factLicence: '<b>Open Source:</b> unter der AGPL-3.0, wie NeoDesk.',
		statusTitle: 'Bereit zum <span class="teal">Installieren</span>',
		statusLead: 'NeoPBX installierst du mit einem Befehl auf Debian und Ubuntu, mit Docker oder ohne. Ein VM-Image gibt es auch.',
		statusBody: 'Es sucht selbst nach neuen Versionen und aktualisiert sich über die Web-Konsole.',
		toDownload: 'Zum Download',
		familyTitle: 'Eine Familie mit <span class="blue">NeoDesk</span>',
		familyLead: 'NeoPBX ist ein eigenes Produkt der Leute hinter NeoDesk, dem Remote-Desktop-Server. Es nutzt das Aussehen und die Regeln von NeoDesk, damit sich beide gleich anfühlen.',
		familyBody: 'Keins braucht das andere. <a class="teal" href="{{PREFIX}}/docs/project/neodesk-and-asterisk/">NeoDesk und Asterisk</a> in der Doku beschreibt, wie beide zusammenarbeiten.',
		questionsTitle: 'Fragen und Antworten',
		skip: 'Zum Inhalt springen'
	}
};

const KEYS = (Object.keys(HOME.en) as (keyof HomeStrings)[]).filter((k) => k !== 'summary');

/** The home page strings a language still lacks; empty when it has them all. */
export function missingHomeStrings(code: string): string[] {
	const have = HOME[code] ?? {};
	const missing: string[] = KEYS.filter((k) => !have[k]).map((k) => `home.${k}`);
	if (code !== 'en' && !have.summary) missing.push('home.summary');
	return missing;
}

/** The home page strings of a language. Only call it for a language that has them all. */
export const homeStringsOf = (code: string) => ({ ...HOME.en, ...HOME[code] }) as HomeStrings;
