// The words of the home page in each language. src/home.html holds the layout, the
// styles and the script, and names each of these with {{t:key}}. A value is HTML: it may
// hold markup, and must escape & and < itself. Links into the site start with {{PREFIX}},
// which becomes /de for German.
//
// A language that has docs pages needs every key here, or the build fails.

import type { HomeShotName } from './home-shots.ts';

export interface HomeStrings {
	/** <title>, at most 60 characters */
	title: string;
	/** The meta description, at most 155 characters */
	description: string;
	/** The description in the home page's structured data; English uses config.summary */
	summary?: string;
	heroTitle: string;
	/** The primary button, to the download page */
	download: string;
	/** The steps of a call, from the caller to the transcript: a heading and a sentence each */
	callTitle: string;
	callText: string;
	hoursTitle: string;
	hoursText: string;
	flowTitle: string;
	flowText: string;
	ringTitle: string;
	ringText: string;
	waitTitle: string;
	waitText: string;
	answerTitle: string;
	answerText: string;
	readTitle: string;
	readText: string;
	/** The end of the page: the install command */
	installTitle: string;
	installText: string;
	/** The heading over the short answers (src/answers.ts) */
	questionsTitle: string;
	/** The link that skips the header */
	skip: string;
	/** What each picture shows, for people who can't see it */
	alt: Record<HomeShotName, string>;
}

export const HOME: Record<string, Partial<HomeStrings>> = {
	en: {
		title: 'NeoPBX: a phone system you run yourself',
		description: 'NeoPBX is a phone system you run yourself, with an API, a command line and a web console, on top of Asterisk. Open source under AGPL-3.0.',
		heroTitle: 'A phone system you run yourself',
		download: 'Download',
		callTitle: 'Somebody calls',
		callText: 'Keep your phone numbers. NeoPBX works with any provider that offers SIP.',
		hoursTitle: 'Are you open?',
		hoursText: 'Set your opening hours once. When you\'re closed, calls go to voicemail or to whoever is on call.',
		flowTitle: 'Press 1 for orders',
		flowText: 'Put your phone menu together on screen, then make a test call before anyone else hears it.',
		ringTitle: 'Everyone\'s phone rings',
		ringText: 'Your desk phone rings, and so do your laptop and your mobile. Pick up wherever you are. There are apps for Windows, Linux and Android.',
		waitTitle: 'Nobody free?',
		waitText: 'Callers can wait in line, ask to be called back or leave a voicemail.',
		answerTitle: 'Somebody picks up',
		answerText: 'Put callers on hold or pass them to a colleague. If someone new needs help, you can listen in and whisper to them.',
		readTitle: 'Read it afterwards',
		readText: 'NeoPBX can write down recorded calls and sum them up for you.',
		installTitle: 'It runs on your own server',
		installText: 'Works on Debian and Ubuntu, with or without Docker. Prefer a virtual machine? There\'s a <a href="{{PREFIX}}/download/">ready-made image</a>.',
		questionsTitle: 'Questions',
		skip: 'Skip to the content',
		alt: {
			caller: 'The web caller in a call from the front door, with the door camera and the button that opens the door',
			numbers: 'Phone numbers in the console, each with its line and where its calls go',
			hours: 'A rule that sends calls to the support line outside office hours',
			flow: 'A call flow on the map, with a test call that ran through it',
			live: 'A live call with the buttons to listen, whisper, join, hold, transfer, park and end it',
			transcript: 'The transcript of a support call with its summary',
			appCall: 'The phone app in a call',
			appRinging: 'The phone app with the same incoming call',
			appTeam: 'The phone app with the queues, two callers waiting, and who is available',
			appVoicemail: 'A voicemail with its transcript in the phone app',
			desktopRinging: 'The desktop app with an incoming call and the buttons to decline and answer'
		}
	},
	de: {
		title: 'NeoPBX: eine Telefonanlage, die du selbst betreibst',
		description: 'NeoPBX ist eine Telefonanlage, die du selbst betreibst, mit API, Kommandozeile und Web-Konsole, auf Basis von Asterisk. Open Source unter der AGPL-3.0.',
		summary:
			'NeoPBX ist eine Telefonanlage, die du selbst betreibst: ein Go-Server mit Web-Konsole, Web-Telefon und Apps, auf Basis von Asterisk. Hinter der Web-Konsole, der Kommandozeile und den Apps steht dieselbe API. NeoPBX ist Open Source unter der AGPL-3.0.',
		heroTitle: 'Eine Telefonanlage, die du selbst betreibst',
		download: 'Herunterladen',
		callTitle: 'Jemand ruft an',
		callText: 'Behalte deine Rufnummern. NeoPBX funktioniert mit jedem Anbieter, der SIP anbietet.',
		hoursTitle: 'Habt ihr offen?',
		hoursText: 'Trag deine Öffnungszeiten einmal ein. Ist geschlossen, landen Anrufe auf dem Anrufbeantworter oder beim Bereitschaftsdienst.',
		flowTitle: 'Drück die 1 für Bestellungen',
		flowText: 'Stell dein Telefonmenü am Bildschirm zusammen und mach einen Testanruf, bevor es jemand anders hört.',
		ringTitle: 'Bei allen klingelt es',
		ringText: 'Das Tischtelefon klingelt, der Laptop und das Handy auch. Geh ran, wo du gerade bist. Apps gibt es für Windows, Linux und Android.',
		waitTitle: 'Niemand frei?',
		waitText: 'Anrufer können warten, sich zurückrufen lassen oder auf den Anrufbeantworter sprechen.',
		answerTitle: 'Jemand geht ran',
		answerText: 'Leg Anrufer in die Warteschleife oder verbinde sie mit Kollegen. Braucht jemand Neues Hilfe, kannst du mithören und leise etwas zuflüstern.',
		readTitle: 'Später nachlesen',
		readText: 'NeoPBX kann aufgenommene Gespräche für dich aufschreiben und zusammenfassen.',
		installTitle: 'Läuft auf deinem eigenen Server',
		installText: 'Geht auf Debian und Ubuntu, mit oder ohne Docker. Lieber eine virtuelle Maschine? Es gibt ein <a href="{{PREFIX}}/download/">fertiges Image</a>.',
		questionsTitle: 'Fragen und Antworten',
		skip: 'Zum Inhalt springen',
		alt: {
			caller: 'Das Web-Telefon im Gespräch mit der Haustür, mit dem Bild der Türkamera und dem Knopf, der die Tür öffnet',
			numbers: 'Rufnummern in der Konsole, jede mit ihrer Leitung und dem Ziel ihrer Anrufe',
			hours: 'Eine Regel, die Anrufe außerhalb der Bürozeiten an die Support-Warteschlange schickt',
			flow: 'Ein Anrufablauf auf der Karte, mit einem Testanruf, der ihn durchlaufen hat',
			live: 'Ein laufender Anruf mit den Knöpfen zum Mithören, Flüstern, Zuschalten, Halten, Weiterleiten, Parken und Beenden',
			transcript: 'Das Transkript eines Support-Anrufs mit seiner Zusammenfassung',
			appCall: 'Die Telefon-App im Gespräch',
			appRinging: 'Die Telefon-App mit demselben eingehenden Anruf',
			appTeam: 'Die Telefon-App mit den Warteschlangen, zwei wartenden Anrufern und wer erreichbar ist',
			appVoicemail: 'Eine Voicemail mit ihrem Transkript in der Telefon-App',
			desktopRinging: 'Die Desktop-App mit einem eingehenden Anruf und den Knöpfen zum Ablehnen und Annehmen'
		}
	}
};

const KEYS = (Object.keys(HOME.en) as (keyof HomeStrings)[]).filter((k) => k !== 'summary');

/** The home page strings a language still lacks; empty when it has them all. */
export function missingHomeStrings(code: string): string[] {
	const have = HOME[code] ?? {};
	const missing: string[] = KEYS.filter((k) => !have[k]).map((k) => `home.${k}`);
	for (const name of Object.keys(HOME.en.alt!) as HomeShotName[]) if (have.alt && !have.alt[name]) missing.push(`home.alt.${name}`);
	if (code !== 'en' && !have.summary) missing.push('home.summary');
	return missing;
}

/** The home page strings of a language. Only call it for a language that has them all. */
export const homeStringsOf = (code: string) => ({ ...HOME.en, ...HOME[code] }) as HomeStrings;
