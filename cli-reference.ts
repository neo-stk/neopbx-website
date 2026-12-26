// Writes the command reference of the docs from what the product's own generator prints.
//
//   node cli-reference.ts <neopbx-checkout>     runs clidocs in the checkout, then writes the pages
//   node cli-reference.ts <folder>              writes the pages from a folder clidocs wrote
//
// clidocs (neopbx-server/cmd/clidocs) writes index.md, one <group>.md per command group,
// excluded.md and commands.json, all from the command table the command line runs on. This
// script turns them into docs pages, keeping the text as clidocs wrote it:
//
//   content/docs/command-line/reference.md                    from index.md
//   content/docs/command-line/reference/<group>.md            from <group>.md
//   content/docs/command-line/reference/routes-left-out.md    from excluded.md
//
// and the same pages under content/de/docs/. The commands stay in English there, as the
// command line prints them; the German pages get a German title, description and intro.
// Every run rewrites the folder, so a group that is gone loses its page, and it drops the
// recorded heading ids of these pages from content/anchors.json: the next build records the
// ids of the commands that exist now. The section "command-line" is in site.config.ts
// already; it shows once it has pages.
//
// While the product has no clidocs yet, the first form says so and changes nothing.
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const REF = 'command-line/reference';

interface Description {
	version: string;
	groups: { name: string; summary: string; commands: unknown[] }[];
	excluded: unknown[];
	counts: Record<string, number>;
}

// The groups' summaries in German, for the German pages' descriptions and intros. A group
// the command table gains needs its line here, or the script stops.
const GERMAN: Record<string, string> = {
	account: 'Das Konto, mit dem dein Token arbeitet',
	announcements: 'Eigene Ansagen: benannte Aufnahmen für Warteschlangen, Menüs, Anrufabläufe und Feiertage',
	'api-tokens': 'API-Token für Skripte und die Kommandozeile',
	audit: 'Wer wann, wo und wie etwas geändert hat',
	backups: 'Sicherungen erstellen, herunterladen und wiederherstellen sowie Zeitplan und Ziele verwalten',
	'call-rules': 'Regeln für eingehende und ausgehende Anrufe, gesperrte Nummern und Bereiche sowie Testläufe für Rufnummern',
	'call-records': 'Datensätze beendeter Anrufe in eine Datei oder an eine TCP-Adresse ausgeben',
	calls: 'Die Anrufliste, laufende Anrufe und Befehle zum Starten und Beenden von Anrufen',
	certificates: "Zertifikate für HTTPS und SIP über TLS auswählen, hochladen und über Let's Encrypt bestellen",
	departments: 'Abteilungen, ihre Mitglieder und deren Rollen',
	devices: 'Telefone, Web-Clients und Apps einer Nebenstelle, jeweils mit eigener SIP-Anmeldung',
	'dial-codes': 'Wahlcodes, mit denen Telefone Funktionen aufrufen',
	dids: 'Rufnummern (DIDs) der Anbieter und die Ziele ihrer eingehenden Anrufe',
	doors: 'Türstationen: wer die Tür im Gespräch öffnen darf, der Code zum Öffnen und die Kamera',
	emergency: 'Der Notrufweg und die Telefonie-Einstellungen für Land, Ortsvorwahl und Aufbewahrung der Anrufliste',
	extensions: 'Nebenstellen mit ihren internen Nummern, Abteilungen und Konten',
	forwarding: 'Weiterleitungen je Status für unbeantwortete und besetzte Anrufe sowie nicht registrierte Geräte, Ausnahmen und Zeitpläne',
	intercom: 'Wahlcode und erlaubte Anrufer für Intercom',
	'ivr-menus': 'Sprachmenüs der digitalen Rezeption mit Begrüßungen, Tasten und Bürozeiten',
	ldap: 'Anmeldung über LDAP oder Active Directory und Test der Verbindung',
	notifications: 'Benachrichtigungen für das Konto deines Tokens',
	numbers: 'Freie und belegte interne Nummern',
	'office-hours': 'Bürozeiten, Pausen und Feiertage verwalten und den aktuellen Zustand von Hand ändern',
	oidc: 'Anmeldung über OpenID-Connect-Anbieter und ihre Einstellungen',
	os: 'Das System des VM-Images: ausstehende Updates von Debian, Neustart, Uhr und Update-Fenster',
	'paging-groups': 'Nummern, die Durchsagen über die Telefone einer Gruppe abspielen',
	'panel-access': 'Lesen und Ändern in einzelnen Bereichen der Konsole',
	pbx: 'Die Verbindung zu Asterisk, ihre Konfiguration und der Neustart',
	phonebook: 'Einträge im persönlichen Telefonbuch und im Firmentelefonbuch, Import und Export',
	phones: 'Tischtelefone provisionieren, Konfiguration und Abrufe prüfen, Telefone neu starten und Modelle nachschlagen',
	presence: 'Besetztlampen und Präsenz der Nebenstellen',
	'prompt-sets': 'Ansagensätze für eigene Aufnahmen anlegen und verwalten',
	prompts: 'Ansagen und Soundpakete finden, abspielen und mit Aufnahmen ersetzen',
	'queue-missed': 'Verpasste Anrufe von Warteschlangen nachverfolgen und als erledigt markieren',
	queues: 'Warteschlangen mit ihren Einstellungen, Agenten und aktuellen Anrufen',
	'ring-groups': 'Interne Nummern, die mehrere Nebenstellen nach einer Strategie klingeln lassen',
	roles: 'Vorgegebene und eigene Rollen mit ihren Berechtigungen',
	server: 'Der Server selbst: ob er läuft, seine Version, die Beschreibung seiner API, seine Sprachen und seine Metriken',
	sessions: 'Die Browser, in denen ein Konto angemeldet ist',
	settings: 'Allgemeine Einstellungen, Netzwerk, Darstellung, Anmeldung und Mail',
	ssh: 'SSH am VM-Image: ob es an ist, mit Schlüsseln ein- und wieder ausschalten',
	statuses: 'Status von Nebenstellen mit Nachricht und optionaler Dauer',
	trunks: 'SIP-Trunks, Anbietervorlagen und die Freigabe von Trunks für Abteilungen',
	users: 'Konten anlegen, bearbeiten, deaktivieren und löschen sowie Systemrollen ändern',
	webcaller: 'Das Web-Telefon, die für Push registrierten Browser und die Push-Einstellungen',
	'call-flows': 'Anrufabläufe entwerfen, veröffentlichen und testen',
	'security': 'Adressen sperren oder erlauben, automatische Sperren und Grenzen für externe Anrufe einstellen',
	'parking': 'Parkplätze und Wahlcodes verwalten, Anrufe parken und zurückholen',
	'conferences': 'Telefonkonferenzen und ihre Teilnehmer verwalten',
	'hot-desking': 'Tischtelefone teilen und Nebenstellen dort an- und abmelden',
	'recordings': 'Gesprächsaufzeichnungen abspielen, herunterladen und löschen',
	'recording-rules': 'Aufzeichnungsregeln mit Hinweisen und Aufbewahrung festlegen',
	'voicemail': 'Mailboxen, Nachrichten, Ansagen und Abhöreinstellungen verwalten',
	'meetings': 'Videokonferenzen, persönliche Räume und Aufnahmen verwalten',
	'webhooks': 'Webhooks und ihre Zustellungen verwalten',
	'events': 'Ereignisse für Webhooks und den Ereignis-Socket nachschlagen',
	'route-points': 'Routingpunkte verwalten und wartende Anrufe weiterleiten',
	'monitor': 'Gespräche mithören, flüstern und sich zuschalten',
	'supervisor': 'Warteschlangen, Agenten und wartende Anrufer im Monitor sehen',
	'wallboards': 'Wallboards und ihre Kiosk-Links verwalten',
	'switchboard': 'Nebenstellen und wartende Anrufe in der Vermittlung sehen',
	'bridges': 'Telefonanlagen verbinden und Rufnummernbereiche freigeben',
	'sites': 'Standorte und ihre Gateway-Verbindungen verwalten',
	'media': 'Codecs, Medienverschlüsselung, NAT und Ländertöne einstellen',
	'music': 'Wartemusik und ihre Zuordnung zu Abteilungen verwalten',
	'fax': 'Faxpostfächer verwalten, Faxe senden und empfangen und die Faxerkennung einstellen',
	'reports': 'Berichte zu Anrufen, Warteschlangen, Gruppen und Agenten anzeigen und exportieren',
	'report-schedules': 'Berichte nach Zeitplan per Mail verschicken',
	'event-log': 'Ereignisse nachschlagen und die Aufbewahrung der Protokolle einstellen',
	'chat': 'Team-Chats, SMS, Schnellantworten und Chat-Einstellungen verwalten',
	'my-devices': 'Deine eigenen Geräte: die Browser, Desktop-Apps und Telefon-Apps, mit denen du telefonierst, und die Tischtelefone deiner Nebenstelle',
	'my-calls': 'Deine laufenden Anrufe auf all deinen Geräten und das Verschieben eines Anrufs auf ein anderes deiner Geräte',
	speech: 'Transkripte, Zusammenfassungen und die Sprach-Engines: die lokale Engine und ein OpenAI-kompatibler Dienst',
	lookup: 'Anbieter für die Nummernsuche: die Systeme, die der Server fragt, wem eine Nummer gehört, NeoDesk zuerst',
	'live-chat': 'Das Live-Chat-Widget auf Websites: Widgets, ihr Einbettungscode, Besucher und Besuchersperren je Abteilung',
	updates: 'Updates des Servers: was verfügbar ist, eine signierte Version installieren, der Kanal',
	storage: 'Was der Server auf der Festplatte behält, wie lange und wie voll die Festplatten sind',
	alerts: 'Systembenachrichtigungen: welche Ereignisse des Ereignisprotokolls an die Admins gemailt werden',
	'mail-templates': 'Die Texte der Mails, die der Server sendet, je Mail und Sprache',
	standby: 'Der Standby-Server: die Rolle, die Einstellungen, ein Abgleich und eine Übernahme',
	discord: 'Discord-Sprachkanäle, die Anrufer wählen können: die Bots, die Kanäle und wer sich einwählen darf'
};

// The icon of each group's page, from src/icons: the icon of the console's page on the same
// thing where there is one. A group the command table gains needs its line here, or the
// script stops.
const ICONS: Record<string, string> = {
	account: 'person',
	'api-tokens': 'key',
	audit: 'policy',
	backups: 'backup',
	'call-rules': 'alt_route',
	calls: 'history',
	certificates: 'verified_user',
	departments: 'apartment',
	devices: 'devices',
	'dial-codes': 'pin',
	dids: 'pin',
	emergency: 'warning',
	extensions: 'person',
	forwarding: 'alt_route',
	intercom: 'cell_tower',
	'ivr-menus': 'smart_toy',
	ldap: 'account_tree',
	notifications: 'notifications_active',
	numbers: 'pin',
	'office-hours': 'schedule',
	oidc: 'login',
	'paging-groups': 'cell_tower',
	'panel-access': 'shield',
	pbx: 'dns',
	phonebook: 'menu_book',
	phones: 'devices',
	presence: 'monitoring',
	'prompt-sets': 'folder',
	prompts: 'video_library',
	queues: 'support_agent',
	'ring-groups': 'group',
	roles: 'admin_panel_settings',
	server: 'dns',
	sessions: 'devices',
	settings: 'settings',
	statuses: 'support_agent',
	trunks: 'router',
	users: 'badge',
	webcaller: 'devices',
	'call-flows': 'flowchart',
	announcements: 'cell_tower',
	'call-records': 'receipt_long',
	doors: 'key',
	os: 'update',
	'queue-missed': 'history',
	ssh: 'terminal',
	'security': 'shield',
	'parking': 'pin',
	'conferences': 'groups',
	'hot-desking': 'devices',
	'recordings': 'video_library',
	'recording-rules': 'policy',
	'voicemail': 'mail',
	'meetings': 'video_settings',
	'webhooks': 'link',
	'events': 'api',
	'route-points': 'alt_route',
	'monitor': 'support_agent',
	'supervisor': 'monitoring',
	'wallboards': 'dashboard',
	'switchboard': 'swap_vert',
	'bridges': 'hub',
	'sites': 'lan',
	'media': 'tune',
	'music': 'video_library',
	'fax': 'receipt_long',
	'reports': 'bar_chart',
	'report-schedules': 'schedule',
	'event-log': 'history',
	'chat': 'chat',
	'my-devices': 'devices',
	'my-calls': 'swap_vert',
	speech: 'translate',
	lookup: 'search',
	'live-chat': 'forum',
	updates: 'update',
	storage: 'hard_drive',
	alerts: 'notifications_active',
	'mail-templates': 'mail',
	standby: 'dns',
	discord: 'groups'
};

/** The folder with clidocs' output: the one given, or one clidocs writes now from the checkout given */
function clidocsFolder(given: string | undefined): string {
	if (given && fs.existsSync(path.join(given, 'commands.json'))) return given;
	const server = given && path.join(given, 'neopbx-server');
	if (!server || !fs.existsSync(path.join(server, 'go.mod'))) {
		console.error('Usage: node cli-reference.ts <neopbx-checkout | folder that go run ./cmd/clidocs -out wrote>');
		process.exit(2);
	}
	if (!fs.existsSync(path.join(server, 'cmd', 'clidocs'))) {
		console.log(`${server}/cmd/clidocs does not exist yet: the product has no command reference, so there is nothing to write.`);
		process.exit(0);
	}
	const out = fs.mkdtempSync(path.join(os.tmpdir(), 'neopbx-clidocs-'));
	const version = fs.readFileSync(path.join(given, 'VERSION'), 'utf8').trim();
	execFileSync('go', ['run', './cmd/clidocs', '-out', out, '-version', version], { cwd: server, stdio: 'inherit' });
	return out;
}
const dir = clidocsFolder(process.argv[2]);
const read = (name: string) => fs.readFileSync(path.join(dir, name), 'utf8').replace(/\r\n?/g, '\n');
const d = JSON.parse(read('commands.json')) as Description;
const missing = d.groups.filter((g) => !GERMAN[g.name]).map((g) => g.name);
if (missing.length) {
	console.error(`No German summary for the group${missing.length > 1 ? 's' : ''} ${missing.join(', ')}; add ${missing.length > 1 ? 'them' : 'it'} to GERMAN in cli-reference.ts`);
	process.exit(1);
}
const noIcon = d.groups.filter((g) => !ICONS[g.name]).map((g) => g.name);
if (noIcon.length) {
	console.error(`No icon for the group${noIcon.length > 1 ? 's' : ''} ${noIcon.join(', ')}; add ${noIcon.length > 1 ? 'them' : 'it'} to ICONS in cli-reference.ts`);
	process.exit(1);
}
if (!d.version) {
	console.error('commands.json names no version; run clidocs with -version <version>');
	process.exit(1);
}

const pageOf = (name: string) => (name === 'excluded' ? 'routes-left-out' : name);

/**
 * clidocs' Markdown as a docs page body: links between its files become docs addresses,
 * every code block is marked quoted (it is the command line's own text), a usage line
 * becomes a text block without a copy button, and a < outside code is escaped, since the
 * docs allow HTML and <role> would vanish as a tag. In a table row, a | inside code (the
 * choices of a flag, `--status online|offline`) is escaped, or it would split the cell.
 */
function adapt(md: string): string {
	const out: string[] = [];
	const lines = md.split('\n');
	for (let i = 0; i < lines.length; i++) {
		const line = lines[i];
		if (line.startsWith('```')) {
			const end = lines.indexOf('```', i + 1);
			const body = lines.slice(i + 1, end);
			const usage = body.every((l) => l.endsWith('[flags]') || l.includes('<'));
			out.push(usage ? '```text quoted' : '```bash quoted', ...body, '```');
			i = end;
			continue;
		}
		const linked = line
			.replace(/\b(\d+) KiB\b/g, (_, kib: string) => `${(Number(kib) * 1024).toLocaleString('en-US')} bytes`)
			.replace(/\b(\d+) MiB\b/g, (_, mib: string) => `${(Number(mib) * 1.048576).toFixed(1)} MB`)
			.replace(/\b(\d+) GiB\b/g, (_, gib: string) => `${(Number(gib) * 1.073741824).toFixed(1)} GB`)
			.replace('Make one in the console under Your account, API tokens.', 'Make one in [API tokens](/docs/administration/api-tokens) in the console.')
			.replace('[excluded.md](excluded.md)', '[Routes without a command](excluded.md)')
			.replace(/\]\(([a-z][a-z0-9-]*)\.md\)/g, (_, name: string) => `](/docs/${REF}/${pageOf(name)})`);
		const row = linked.startsWith('|');
		out.push(
			linked
				.split('`')
				.map((part, n) => (n % 2 ? (row ? part.replace(/(?<!\\)\|/g, '\\|') : part) : part.replace(/</g, '&lt;')))
				.join('`')
		);
	}
	return out.join('\n');
}

function frontMatter(fields: Record<string, string | number | boolean>): string {
	return `---\n${Object.entries(fields)
		.map(([k, v]) => `${k}: ${v}`)
		.join('\n')}\n---\n\n`;
}

const pages = new Map<string, string>();
const put = (rel: string, text: string) => pages.set(rel, text.replace(/\n{3,}/g, '\n\n').trim() + '\n');
const commands = d.counts.commands;
const groupCount = d.counts.groups;

// The reference's own page: what clidocs put in index.md, without its h1
{
	const body = adapt(read('index.md').replace(/^# .*\n+/, ''));
	const groups = body.slice(body.indexOf('## Groups'));
	const germanHeadings: Record<string, string> = {
		'Groups': 'Gruppen {#groups}',
		'Commands of the command line itself': 'Befehle der Kommandozeile {#commands-of-the-command-line-itself}',
		'Flags for every command': 'Flags für alle Befehle {#flags-for-every-command}',
		'Environment': 'Umgebung {#environment}',
		'Exit codes': 'Exit-Codes {#exit-codes}',
		'AI agents': 'KI-Agenten {#ai-agents}'
	};
	const germanBody = groups
		.replace(/^## (.+)$/gm, (heading, title: string) => germanHeadings[title] ? `## ${germanHeadings[title]}` : heading)
		.replace('| Group | What it is for | Commands |', '| Gruppe | Zweck | Befehle |')
		.replace(/^(\| \[([^\]]+)\]\([^)]+\) \| )[^|]+(\| \d+ \|)$/gm,
			(row, start: string, group: string, end: string) => GERMAN[group] ? `${start}${GERMAN[group]}. ${end}` : row);
	put(
		`docs/${REF}.md`,
		frontMatter({
			title: 'Command reference',
			description: 'Every command of the neopbx command line by group, the flags every command takes, its environment variables and its exit codes.',
			order: 9,
			fold: true,
			quoted: true,
			icon: 'menu_book'
		}) +
			`Look up ${commands} commands in ${groupCount} groups. Each group lists the arguments, flags, required permissions and API routes. See [Install and sign in](/docs/command-line/use-the-cli) to get started.\n\n${groups}`
	);
	put(
		`de/docs/${REF}.md`,
		frontMatter({
			title: 'Befehlsreferenz',
			description: 'Alle Befehle der Kommandozeile neopbx nach Gruppen, die Flags, die jeder Befehl kennt, ihre Umgebungsvariablen und ihre Exit-Codes.',
			order: 9,
			fold: true,
			quoted: true
		}) +
			`Schlage ${commands} Befehle in ${groupCount} Gruppen nach. Jede Gruppe listet Argumente, Flags, nötige Berechtigungen und API-Routen. Unter [Installieren und anmelden](/docs/command-line/use-the-cli) findest du den Einstieg.\n\nDie Befehlsbeschreibungen stehen auf Englisch, so wie die Kommandozeile sie mit \`--help\` zeigt.\n\n${germanBody}`
	);
}

// One page per group: its commands, as clidocs wrote them, one level up
d.groups.forEach((g, i) => {
	const raw = read(`${g.name}.md`);
	// The group's heading and its summary line go; the page's title and intro take their place
	const commandsPart = raw.slice(raw.indexOf('\n### '));
	const body = adapt(commandsPart.replace(/^### /gm, '## '));
	const n = g.commands.length;
	const summary = g.summary.replace(/\.$/, '');
	const description = g.name === 'security' ? 'Manage address lists, automatic blocks, feeds, password rules and call limits' : summary;
	const intro = `\`neopbx ${g.name} --help\` lists the same commands in the terminal. The flags every command takes are in the [command reference](/docs/${REF}#flags-for-every-command).`;
	put(
		`docs/${REF}/${g.name}.md`,
		frontMatter({ title: `neopbx ${g.name}`, description: `${n} command${n === 1 ? '' : 's'}. ${description}.`, order: i + 1, quoted: true, icon: ICONS[g.name] }) + `${summary}.\n\n${intro}\n\n${body}`
	);
	const de = GERMAN[g.name];
	put(
		`de/docs/${REF}/${g.name}.md`,
		frontMatter({ title: `neopbx ${g.name}`, description: `${n} ${n === 1 ? 'Befehl' : 'Befehle'}. ${de}.`, order: i + 1, quoted: true }) +
			`${de}.\n\nDie Befehle stehen hier auf Englisch, so wie die Kommandozeile sie mit \`neopbx ${g.name} --help\` zeigt. Die Flags, die jeder Befehl kennt, stehen in der [Befehlsreferenz](/docs/${REF}#flags-for-every-command).\n\n${body}`
	);
});

// The routes the command line leaves out, by reason
{
	const body = adapt(read('excluded.md').replace(/^## .*\n+/, ''));
	put(
		`docs/${REF}/routes-left-out.md`,
		frontMatter({
			title: 'Routes without a command',
			description: 'The API routes the command line leaves out, and the reason for each.',
			order: 100,
			quoted: true,
			icon: 'alt_route'
		}) + body
	);
	put(
		`de/docs/${REF}/routes-left-out.md`,
		frontMatter({
			title: 'Routen ohne Befehl',
			description: 'Die Routen der API, die die Kommandozeile auslässt, und der Grund für jede.',
			order: 100,
			quoted: true
		}) + `Die Gründe stehen hier auf Englisch, wie der Generator der Kommandozeile sie schreibt.\n\n${body}`
	);
}

// Write: the group folders are the script's alone, so they are made new
for (const base of ['content/docs', 'content/de/docs']) fs.rmSync(path.join(root, base, REF), { recursive: true, force: true });
for (const [rel, text] of pages) {
	const file = path.join(root, 'content', rel);
	fs.mkdirSync(path.dirname(file), { recursive: true });
	fs.writeFileSync(file, text);
}

// Forget the heading ids of these pages; the next build records the ones that exist now
const anchorsFile = path.join(root, 'content/anchors.json');
if (fs.existsSync(anchorsFile)) {
	const anchors = JSON.parse(fs.readFileSync(anchorsFile, 'utf8')) as Record<string, string[]>;
	for (const slug of Object.keys(anchors)) if (slug === REF || slug.startsWith(`${REF}/`)) delete anchors[slug];
	fs.writeFileSync(anchorsFile, JSON.stringify(anchors, null, '\t') + '\n');
}

console.log(`Wrote ${pages.size} pages: ${commands} commands in ${groupCount} groups, ${d.excluded.length} routes left out, from product source`);
