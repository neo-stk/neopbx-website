interface AreaText {
	title: string;
	description: string;
}

// The keys are tags in content/openapi.json. Keep both languages for every tag in use.
export const AREA_TEXT: Record<string, Record<'en' | 'de', AreaText>> = {
	system: {
		en: { title: 'Server', description: 'Check the server or read its metrics and OpenAPI description.' },
		de: { title: 'Server', description: 'Prüfe den Server oder lies seine Metriken und die OpenAPI-Beschreibung.' }
	},
	i18n: {
		en: { title: 'Languages', description: 'List the console languages and read their texts.' },
		de: { title: 'Sprachen', description: 'Rufe die Sprachen der Konsole und ihre Texte ab.' }
	},
	auth: {
		en: { title: 'Sign-in and sessions', description: 'Set up the first account, sign in with a password or passkey, request a reset or check a session.' },
		de: { title: 'Anmeldung und Sitzungen', description: 'Richte das erste Konto ein, melde dich mit Passwort oder Passkey an, setze ein Passwort zurück oder prüfe eine Sitzung.' }
	},
	console: {
		en: { title: 'Web console', description: 'Load console data, search for people or change display settings.' },
		de: { title: 'Web-Konsole', description: 'Lade Daten für die Konsole, suche nach Personen oder ändere Anzeigeeinstellungen.' }
	},
	users: {
		en: { title: 'Accounts', description: 'Manage accounts, their sessions and their console access.' },
		de: { title: 'Konten', description: 'Verwalte Konten, ihre Sitzungen und ihren Zugriff auf die Konsole.' }
	},
	departments: {
		en: { title: 'Departments', description: 'Manage departments and their members.' },
		de: { title: 'Abteilungen', description: 'Verwalte Abteilungen und ihre Mitglieder.' }
	},
	roles: {
		en: { title: 'Roles and permissions', description: 'Read or change roles, permissions and console access.' },
		de: { title: 'Rollen und Berechtigungen', description: 'Lies oder ändere Rollen, Berechtigungen und den Zugriff auf die Konsole.' }
	},
	tokens: {
		en: { title: 'API tokens', description: 'List, create or revoke API tokens.' },
		de: { title: 'API-Token', description: 'Rufe API-Token ab, erstelle neue oder widerrufe sie.' }
	},
	audit: {
		en: { title: 'Audit log', description: 'Read and filter the audit log.' },
		de: { title: 'Audit-Log', description: 'Lies und filtere das Prüfprotokoll.' }
	},
	me: {
		en: { title: 'Your account', description: 'Manage your profile, password, second factor and sessions, or read sign-in settings.' },
		de: { title: 'Dein Konto', description: 'Verwalte dein Profil, dein Passwort, deinen zweiten Faktor und deine Sitzungen oder lies die Anmeldeeinstellungen.' }
	},
	pbx: {
		en: { title: 'Asterisk link', description: 'Read the link status, apply the Asterisk configuration or request a restart.' },
		de: { title: 'Verbindung zu Asterisk', description: 'Prüfe die Verbindung, wende die Asterisk-Konfiguration an oder löse einen Neustart aus.' }
	},
	settings: {
		en: { title: 'Server settings', description: 'Read or change general settings, the network for calls and the console appearance.' },
		de: { title: 'Servereinstellungen', description: 'Lies oder ändere allgemeine Einstellungen, das Netzwerk für Anrufe und die Darstellung der Konsole.' }
	},
	identity: {
		en: { title: 'Identity providers and directory', description: 'List sign-in methods or configure and test OpenID Connect providers and the LDAP directory.' },
		de: { title: 'Identitätsanbieter und Verzeichnisdienst', description: 'Rufe Anmeldemethoden ab oder richte OpenID-Connect-Anbieter und den LDAP-Verzeichnisdienst ein und teste sie.' }
	},
	mail: {
		en: { title: 'Mail API', description: 'Read or change SMTP settings, send a test message and check the outbox.' },
		de: { title: 'Mail-API', description: 'Lies oder ändere SMTP-Einstellungen, sende eine Testmail und prüfe den Postausgang.' }
	},
	certificates: {
		en: { title: 'Certificates', description: 'Choose a certificate source, upload a certificate and key, or issue a certificate with ACME.' },
		de: { title: 'Zertifikate', description: 'Wähle die Quelle des Zertifikats, lade ein Zertifikat mit Schlüssel hoch oder bestelle es über ACME.' }
	},
	extensions: {
		en: { title: 'Extensions, devices and internal numbers', description: 'Manage extensions and their SIP devices, and look up free and assigned internal numbers.' },
		de: { title: 'Nebenstellen, Geräte und interne Nummern', description: 'Verwalte Nebenstellen und ihre SIP-Geräte und prüfe, welche internen Nummern frei oder belegt sind.' }
	},
	trunks: {
		en: { title: 'SIP trunks and phone numbers', description: 'Look up provider templates, manage SIP trunks and their DIDs, and set which departments can use each trunk.' },
		de: { title: 'SIP-Trunks und Rufnummern', description: 'Rufe Anbietervorlagen ab, verwalte SIP-Trunks und ihre Rufnummern (DIDs) und lege je Trunk fest, welche Abteilungen ihn nutzen dürfen.' }
	},
	call_rules: {
		en: { title: 'Call rules and emergency calls', description: 'Manage and test call rules and emergency routes, block numbers and change calling settings.' },
		de: { title: 'Anrufregeln und Notrufe', description: 'Verwalte und teste Anrufregeln und Notrufwege, sperre Nummern und ändere die Telefonie-Einstellungen.' }
	},
	calls: {
		en: { title: 'Call journal and live calls', description: 'Read the call journal, see live calls, or start and end calls.' },
		de: { title: 'Anrufliste und laufende Anrufe', description: 'Lies die Anrufliste, sieh dir laufende Anrufe an oder starte und beende Anrufe.' }
	},
	webcaller: {
		en: { title: 'Web caller', description: 'Read the browser phone profile, obtain SIP credentials and manage push subscriptions and settings.' },
		de: { title: 'Web-Telefon', description: 'Lies das Profil für das Web-Telefon, rufe SIP-Anmeldedaten ab und verwalte Push-Abos und Einstellungen.' }
	},
	backups: {
		en: { title: 'Backup and restore', description: 'Create, upload, download and restore backups. Manage schedules and storage targets.' },
		de: { title: 'Sichern und wiederherstellen', description: 'Erstelle Sicherungen, lade sie hoch oder herunter und stelle sie wieder her. Verwalte Zeitpläne und Speicherziele.' }
	},
	phones: {
		en: { title: 'Desk phone provisioning', description: 'Manage phones, models, configuration, provisioning URLs, fetch logs and resync.' },
		de: { title: 'Tischtelefone provisionieren', description: 'Verwalte Telefone, Modelle, Konfiguration, Provisionierungs-URLs, Abrufprotokolle und erneute Abrufe.' }
	},
	prompts: {
		en: { title: 'Prompts and sound packs', description: 'List and listen to prompts, check installed packs and manage recordings in prompt sets.' },
		de: { title: 'Ansagen und Soundpakete', description: 'Liste Ansagen auf, hör sie an, prüfe installierte Pakete und verwalte Aufnahmen in Ansagensätzen.' }
	},
	presence: {
		en: { title: 'Presence and device keys', description: 'Read extension presence and manage programmable keys, presence shares and call pickup settings.' },
		de: { title: 'Präsenz und Gerätetasten', description: 'Lies die Präsenz von Nebenstellen und verwalte programmierbare Tasten, Freigaben und Einstellungen zum Heranholen.' }
	},
	statuses: {
		en: { title: 'Statuses and forwarding', description: 'Set a status, change forwarding rules, set exceptions and schedules, or configure dial codes.' },
		de: { title: 'Status und Weiterleitung', description: 'Setze einen Status, ändere Weiterleitungen, Ausnahmen und Zeitpläne oder richte Wahlcodes ein.' }
	},
	ring_groups: {
		en: { title: 'Ring groups, paging and intercom', description: 'Manage ring and paging groups, their members and settings, and configure intercom.' },
		de: { title: 'Ringgruppen, Durchsagen und Intercom', description: 'Verwalte Ring- und Durchsagegruppen, ihre Mitglieder und Einstellungen und richte Intercom ein.' }
	},
	office_hours: {
		en: { title: 'Office hours and holidays', description: 'Manage schedules, check public holidays and open or close schedules by hand.' },
		de: { title: 'Bürozeiten und Feiertage', description: 'Verwalte Zeitpläne, prüfe Feiertage und öffne oder schließe von Hand.' }
	},
	ivr: {
		en: { title: 'Digital receptionists', description: 'Manage menus, greetings, key actions, timeouts and office hours.' },
		de: { title: 'Digitale Rezeption', description: 'Verwalte Menüs, Begrüßungen, Tasten, Zeitüberschreitungen und Bürozeiten.' }
	},
	queues: {
		en: { title: 'Queues and agents', description: 'Manage queues, agent logins and breaks, and read the live queue counters.' },
		de: { title: 'Warteschlangen und Agenten', description: 'Verwalte Warteschlangen, Anmeldungen und Pausen von Agenten und lies die Live-Zähler.' }
	},
	overview: {
		en: { title: 'Phone system status', description: 'Read the Asterisk link, current calls, devices and trunks visible to the account.' },
		de: { title: 'Zustand der Telefonanlage', description: 'Prüfe die Asterisk-Verbindung und lies die für das Konto sichtbaren Anrufe, Geräte und SIP-Trunks.' }
	},
	phonebook: {
		en: { title: 'Phonebooks', description: 'Manage, import and export contacts and look up a caller by number.' },
		de: { title: 'Telefonbücher', description: 'Verwalte, importiere und exportiere Kontakte und suche Anrufer anhand ihrer Rufnummer.' }
	},
	bridges: {
		en: { title: 'Phone system bridges', description: 'Pair phone systems and manage bridge routing and status.' },
		de: { title: 'Brücken zwischen Telefonanlagen', description: 'Kopple Telefonanlagen und verwalte Rufwege und den Zustand der Brücken.' }
	},
	callFlows: {
		en: { title: 'Call flows', description: 'Edit, publish and test voice applications.' },
		de: { title: 'Anrufabläufe', description: 'Bearbeite, veröffentliche und teste Sprachanwendungen.' }
	},
	call_control: {
		en: { title: 'Call control and route points', description: 'Control calls, read live state and direct callers waiting at route points.' },
		de: { title: 'Anrufsteuerung und Routingpunkte', description: 'Steuere Anrufe, lies den aktuellen Zustand und leite wartende Anrufer weiter.' }
	},
	chat: {
		en: { title: 'Team chat and SMS', description: 'Manage conversations, messages, files and SMS settings.' },
		de: { title: 'Team-Chat und SMS', description: 'Verwalte Unterhaltungen, Nachrichten, Dateien und SMS-Einstellungen.' }
	},
	clicktocall: {
		en: { title: 'Click-to-call', description: 'Pair a browser extension and start calls from web pages.' },
		de: { title: 'Click-to-Call', description: 'Kopple eine Browser-Erweiterung und starte Anrufe von Webseiten.' }
	},
	conferences: {
		en: { title: 'Audio conference rooms', description: 'Manage rooms, members and moderator actions.' },
		de: { title: 'Telefonkonferenzräume', description: 'Verwalte Räume, Teilnehmer und Moderationsaktionen.' }
	},
	fax: {
		en: { title: 'Fax', description: 'Manage fax boxes, send documents and download received faxes.' },
		de: { title: 'Fax', description: 'Verwalte Faxboxen, sende Dokumente und lade empfangene Faxe herunter.' }
	},
	hotdesk: {
		en: { title: 'Hot desking', description: 'Share desk phones and manage logins.' },
		de: { title: 'Hot Desking', description: 'Teile Tischtelefone und verwalte Anmeldungen.' }
	},
	logs: {
		en: { title: 'Event log', description: 'Read server events and manage log retention.' },
		de: { title: 'Ereignisprotokoll', description: 'Lies Serverereignisse und ändere die Aufbewahrung.' }
	},
	mcp: {
		en: { title: 'MCP over HTTP', description: 'Use the Model Context Protocol endpoint with an API token.' },
		de: { title: 'MCP über HTTP', description: 'Nutze den Endpunkt für das Model Context Protocol mit einem API-Token.' }
	},
	media: {
		en: { title: 'Call media settings', description: 'Configure codecs, encryption and network settings for calls.' },
		de: { title: 'Medieneinstellungen für Anrufe', description: 'Stelle Codecs, Verschlüsselung und das Netzwerk für Anrufe ein.' }
	},
	meetings: {
		en: { title: 'Video meetings', description: 'Schedule meetings and manage participation and recordings.' },
		de: { title: 'Videokonferenzen', description: 'Plane Videokonferenzen und verwalte Teilnehmer und Aufnahmen.' }
	},
	music: {
		en: { title: 'Music on hold', description: 'Manage music classes, files and department defaults.' },
		de: { title: 'Wartemusik', description: 'Verwalte Musikklassen, Dateien und Vorgaben je Abteilung.' }
	},
	doors: {
		en: { title: 'Door stations', description: 'Set up door stations, open a door from a call or read the camera picture.' },
		de: { title: 'Türstationen', description: 'Richte Türstationen ein, öffne eine Tür aus einem Gespräch oder rufe das Kamerabild ab.' }
	},
	parking: {
		en: { title: 'Call parking', description: 'Manage parking slots, park calls and retrieve them.' },
		de: { title: 'Anrufe parken', description: 'Verwalte Parkplätze, parke Anrufe und hole sie zurück.' }
	},
	recordings: {
		en: { title: 'Call recordings', description: 'Set recording rules and manage the audio they produce.' },
		de: { title: 'Gesprächsaufzeichnungen', description: 'Lege Aufzeichnungsregeln fest und verwalte die erzeugten Aufnahmen.' }
	},
	reports: {
		en: { title: 'Reports and scheduled exports', description: 'Run reports, download exports and schedule email delivery.' },
		de: { title: 'Berichte und geplante Exporte', description: 'Führe Berichte aus, lade Exporte herunter und plane den Versand per Mail.' }
	},
	security: {
		en: { title: 'Attack protection', description: 'Manage address lists, automatic blocks and outside call limits.' },
		de: { title: 'Angriffsschutz', description: 'Verwalte Adresslisten, automatische Sperren und Grenzen für externe Anrufe.' }
	},
	sites: {
		en: { title: 'Remote sites', description: 'Manage sites, gateways and their devices.' },
		de: { title: 'Standorte', description: 'Verwalte Standorte, Gateways und ihre Geräte.' }
	},
	supervision: {
		en: { title: 'Queue supervision and switchboard', description: 'Monitor calls and queues, manage wallboards and direct waiting calls.' },
		de: { title: 'Warteschlangenaufsicht und Vermittlung', description: 'Beobachte Anrufe und Warteschlangen, verwalte Wallboards und leite wartende Anrufe weiter.' }
	},
	voicemail: {
		en: { title: 'Voicemail', description: 'Manage mailboxes, greetings, messages and delivery.' },
		de: { title: 'Mailboxen', description: 'Verwalte Mailboxen, Ansagen, Nachrichten und Zustellung.' }
	},
	webhooks: {
		en: { title: 'Webhooks and events', description: 'Subscribe to events and check webhook deliveries.' },
		de: { title: 'Webhooks und Ereignisse', description: 'Abonniere Ereignisse und prüfe Zustellungen von Webhooks.' }
	},
	apps: {
		en: { title: 'Apps', description: 'Sign in the desktop and phone apps, manage their sessions and set up their devices.' },
		de: { title: 'Apps', description: 'Melde die Desktop- und Telefon-Apps an, verwalte ihre Sitzungen und richte ihre Geräte ein.' }
	},
	lookup: {
		en: { title: 'Lookup providers', description: 'Connect the systems the server asks who a number belongs to, NeoDesk first.' },
		de: { title: 'Nummernsuche', description: 'Verbinde die Systeme, die der Server fragt, wem eine Nummer gehört, NeoDesk zuerst.' }
	},
	people: {
		en: { title: 'People', description: 'List accounts with their extension, devices and whether calls reach them.' },
		de: { title: 'Personen', description: 'Liste Konten mit ihrer Nebenstelle, ihren Geräten und ob Anrufe sie erreichen.' }
	},
	'mobile-push': {
		en: { title: 'Mobile push', description: "Set up the push relay, register a phone's push tokens and read what is waiting for it." },
		de: { title: 'Push für Telefone', description: 'Richte das Push-Relay ein, melde die Push-Token eines Telefons an und lies, was für es wartet.' }
	},
	speech: {
		en: { title: 'Speech', description: 'Read and search transcripts and summaries, and set up the speech engines.' },
		de: { title: 'Sprache', description: 'Lies und durchsuche Transkripte und Zusammenfassungen und richte die Sprach-Engines ein.' }
	},
	live_chat: {
		en: { title: 'Live chat', description: 'Manage the live chat widget on websites, its embed code, visitors and blocked addresses.' },
		de: { title: 'Live-Chat', description: 'Verwalte das Live-Chat-Widget auf Websites, seinen Einbettungscode, Besucher und gesperrte Adressen.' }
	},
	discord: {
		en: { title: 'Discord', description: 'Connect Discord bots and let callers dial into voice channels.' },
		de: { title: 'Discord', description: 'Verbinde Discord-Bots und lass Anrufer in Sprachkanäle wählen.' }
	}
};
