// The download page, /download/ and /de/download/: how to install the newest release of the
// server (Docker, the native install, the VM image), the desktop app's packages for Windows
// and Linux and the Android app's APK, with their SHA-256. Everything comes from the
// releases the build read (src/release.ts), so the page follows each new release without
// an edit. While there is no release it says so and names no version.

import { esc, link } from './brand-shared.ts';
import { fill } from './i18n.ts';
import { isFullRelease, type Release, type ReleaseFile, type Releases } from './release.ts';

/** The words of the copy buttons, the same as on the docs pages */
export interface CopyWords {
	copy: string;
	copied: string;
	copyFailed: string;
	copyCode: string;
	codeBlock: string;
}

export interface DownloadContext {
	/** The page's language */
	code: string;
	/** A docs page by its logical address (/docs/...), in the page's language */
	docs: (p: string) => string;
	repo: string;
	releases: Releases | null;
	/** The version the docs are built for, the server release's */
	version: string | null;
	copy: CopyWords;
	/** A size in the page's language and units */
	size: (bytes: number) => string;
	/** A date in the page's language */
	date: (iso: string) => string;
}

export interface DownloadPage {
	title: string;
	/** <title>, at most 60 characters */
	pageTitle: string;
	/** The meta description, at most 155 characters */
	description: string;
	main: string;
}

interface Words {
	title: string;
	description: string;
	/** {version}, {date}, {notes} */
	release: string;
	releaseCandidate: string;
	notes: string;
	noRelease: string;
	serverTitle: string;
	serverLead: string;
	docker: string;
	dockerText: string;
	native: string;
	nativeText: string;
	vm: string;
	vmText: string;
	formats: Record<'qcow2' | 'ova' | 'vhdx.zip' | 'raw.xz', string>;
	desktopTitle: string;
	/** {version} */
	desktopLead: string;
	unsigned: string;
	/** {deb}, {number}, {version}: a candidate's version in the packages and in the app */
	desktopVersions: string;
	/** {number} is the release the candidate goes to; ends before the link to {updates} */
	desktopCandidateUpdates: string;
	desktopUpdates: string;
	noDesktop: string;
	androidTitle: string;
	androidLead: string;
	androidPreview: string;
	androidStops: string;
	androidGuide: string;
	apk: string;
	packages: Record<'windows-x64.exe' | 'windows-x64.msi' | 'linux-amd64.deb' | 'linux-x86_64.rpm' | 'linux-x86_64.AppImage', string>;
	checkTitle: string;
	/** HTML; {updates} is the docs page on updates */
	check: string;
	file: string;
	size: string;
	sha: string;
	more: string;
	installGuide: string;
	nativeGuide: string;
	vmGuide: string;
}

const WORDS: Record<string, Words> = {
	en: {
		title: 'Download NeoPBX',
		description: 'Install the NeoPBX server with Docker, natively or as a VM image, and get the apps for Windows, Linux and Android, each with its SHA-256.',
		release: 'NeoPBX {version}, released {date}. {notes}',
		releaseCandidate: 'A release candidate: try it before the release.',
		notes: 'Release notes',
		noRelease: 'NeoPBX has no release yet. Until there is one, you can install a development build.',
		serverTitle: 'Server',
		serverLead: 'The server runs on Debian 12 or 13 and Ubuntu 22.04 or 24.04. The installer checks the release’s signature and every file it uses before it changes anything.',
		docker: 'With Docker',
		dockerText: 'Installs the server, Asterisk and two SIP keepers as four containers (from two images) in /opt/neopbx, and Docker itself when it is missing.',
		native: 'Without Docker',
		nativeText: 'Installs the server and Asterisk as two systemd services.',
		vm: 'As a VM image',
		vmText: 'The native install on Debian 13, ready to import.',
		formats: { qcow2: 'Proxmox VE, KVM', ova: 'VMware, VirtualBox', 'vhdx.zip': 'Hyper-V', 'raw.xz': 'Other hypervisors and clouds' },
		desktopTitle: 'Desktop app',
		desktopLead: 'NeoPBX for Windows and Linux, version {version}. It signs in to your server and rings with your calls.',
		unsigned: 'The packages are not signed with a code signing certificate, so Windows and some Linux tools warn before they install them. Compare the SHA-256 below before you go on.',
		desktopVersions: 'Inside the packages the version reads {deb} for deb and rpm and {number} on Windows. The app shows {version}.',
		desktopCandidateUpdates: 'An installed candidate updates to {number} once it is out, and to the next candidate only on the update channel prerelease.',
		desktopUpdates: 'Updates of the desktop app',
		noDesktop: 'The desktop app has no release yet.',
		androidTitle: 'Android app',
		androidLead: 'NeoPBX for phones with Android 9 or later. It signs in to your server, rings with your calls and updates itself.',
		androidPreview: 'The app is a preview. Don’t make it your only phone.',
		androidStops: 'Android or the battery saver of the phone’s maker can stop it, and then calls don’t ring.',
		androidGuide: 'Install the Android app',
		apk: 'Android, 64-bit ARM (APK)',
		packages: {
			'windows-x64.exe': 'Windows, for one person',
			'windows-x64.msi': 'Windows, for every person (MSI)',
			'linux-amd64.deb': 'Debian, Ubuntu',
			'linux-x86_64.rpm': 'Fedora, openSUSE',
			'linux-x86_64.AppImage': 'Linux x86-64 (AppImage)'
		},
		checkTitle: 'Check a download',
		check: 'Compare a file’s SHA-256 with <code>sha256sum &lt;file&gt;</code> on Linux or <code>Get-FileHash &lt;file&gt;</code> in PowerShell. The server release’s <code>SHA256SUMS</code> and <code>manifest.json</code> and <code>android-manifest.json</code> of the apps’ release are signed with the release key; {updates} says how to check them.',
		file: 'File',
		size: 'Size',
		sha: 'SHA-256',
		more: 'Updates and the release key',
		installGuide: 'Installation guide',
		nativeGuide: 'The native install',
		vmGuide: 'Import the VM image'
	},
	de: {
		title: 'NeoPBX herunterladen',
		description: 'Installiere den NeoPBX-Server mit Docker, nativ oder als VM-Image, und hol dir die Apps für Windows, Linux und Android, jeweils mit SHA-256.',
		release: 'NeoPBX {version}, veröffentlicht am {date}. {notes}',
		releaseCandidate: 'Ein Release-Kandidat: zum Ausprobieren vor der Veröffentlichung.',
		notes: 'Versionshinweise',
		noRelease: 'NeoPBX ist noch nicht veröffentlicht. Bis dahin kannst du einen Entwicklungsstand installieren.',
		serverTitle: 'Server',
		serverLead: 'Der Server läuft unter Debian 12 oder 13 und Ubuntu 22.04 oder 24.04. Der Installer prüft die Signatur der Version und jede Datei, die er verwendet, bevor er etwas ändert.',
		docker: 'Mit Docker',
		dockerText: 'Installiert den Server, Asterisk und zwei SIP-Keeper als vier Container (aus zwei Images) in /opt/neopbx, und Docker selbst, wenn es fehlt.',
		native: 'Ohne Docker',
		nativeText: 'Installiert den Server und Asterisk als zwei systemd-Dienste.',
		vm: 'Als VM-Image',
		vmText: 'Die native Installation auf Debian 13, bereit zum Importieren.',
		formats: { qcow2: 'Proxmox VE, KVM', ova: 'VMware, VirtualBox', 'vhdx.zip': 'Hyper-V', 'raw.xz': 'Andere Hypervisoren und Clouds' },
		desktopTitle: 'Desktop-App',
		desktopLead: 'NeoPBX für Windows und Linux, Version {version}. Sie meldet sich an deinem Server an und klingelt bei deinen Anrufen.',
		unsigned: 'Die Pakete sind nicht mit einem Codesignatur-Zertifikat signiert, deshalb warnen Windows und manche Linux-Werkzeuge vor der Installation. Vergleiche vorher die SHA-256 unten.',
		desktopVersions: 'In den Paketen heißt die Version {deb} bei deb und rpm und {number} unter Windows. Die App zeigt {version}.',
		desktopCandidateUpdates: 'Ein installierter Kandidat aktualisiert sich auf {number}, sobald diese Version erscheint, und auf den nächsten Kandidaten nur im Update-Kanal prerelease.',
		desktopUpdates: 'Updates der Desktop-App',
		noDesktop: 'Die Desktop-App ist noch nicht veröffentlicht.',
		androidTitle: 'Android-App',
		androidLead: 'NeoPBX für Telefone mit Android 9 oder neuer. Sie meldet sich an deinem Server an, klingelt bei deinen Anrufen und aktualisiert sich selbst.',
		androidPreview: 'Die App ist eine Vorschau. Nutz sie nicht als dein einziges Telefon.',
		androidStops: 'Android oder der Akkusparer des Herstellers kann sie beenden, und dann klingeln Anrufe nicht.',
		androidGuide: 'Die Android-App installieren',
		apk: 'Android, 64-Bit-ARM (APK)',
		packages: {
			'windows-x64.exe': 'Windows, für eine Person',
			'windows-x64.msi': 'Windows, für alle Personen (MSI)',
			'linux-amd64.deb': 'Debian, Ubuntu',
			'linux-x86_64.rpm': 'Fedora, openSUSE',
			'linux-x86_64.AppImage': 'Linux x86-64 (AppImage)'
		},
		checkTitle: 'Einen Download prüfen',
		check: 'Vergleiche die SHA-256 einer Datei mit <code>sha256sum &lt;Datei&gt;</code> unter Linux oder <code>Get-FileHash &lt;Datei&gt;</code> in PowerShell. <code>SHA256SUMS</code> der Server-Version sowie <code>manifest.json</code> und <code>android-manifest.json</code> der App-Version sind mit dem Release-Schlüssel signiert; {updates} beschreibt, wie du sie prüfst.',
		file: 'Datei',
		size: 'Größe',
		sha: 'SHA-256',
		more: 'Updates und der Release-Schlüssel',
		installGuide: 'Installationsanleitung',
		nativeGuide: 'Die native Installation',
		vmGuide: 'Das VM-Image importieren'
	}
};

export const hasDownload = (code: string) => code in WORDS;

function codeBlock(c: DownloadContext, lines: string[]): string {
	const code = lines.map((l) => esc(l)).join('\n');
	return (
		`<div class="code"><button type="button" class="copy" aria-label="${esc(c.copy.copyCode)}" data-copied="${esc(c.copy.copied)}" data-failed="${esc(c.copy.copyFailed)}">${esc(c.copy.copy)}</button>` +
		`<pre aria-label="${esc(`${c.copy.codeBlock}, bash`)}"><code>${code}</code></pre></div>`
	);
}

/** The table of files: what each is for, its size and its SHA-256 */
function fileTable(c: DownloadContext, w: Words, rows: { what: string; file: ReleaseFile }[]): string {
	const body = rows
		.map(
			({ what, file }) =>
				`<tr><th scope="row"><a href="${esc(file.url)}">${esc(what)}</a><span class="dl-name">${esc(file.name)}</span></th>` +
				`<td class="dl-size">${esc(c.size(file.size))}</td>` +
				`<td class="dl-sha">${file.sha256 ? `<code>${esc(file.sha256)}</code>` : '–'}</td></tr>`
		)
		.join('\n');
	return `<div class="table-wrap"><table class="dl-files"><thead><tr><th scope="col">${esc(w.file)}</th><th scope="col">${esc(w.size)}</th><th scope="col">${esc(w.sha)}</th></tr></thead><tbody>\n${body}\n</tbody></table></div>`;
}

function serverPart(c: DownloadContext, w: Words, r: Release | null, version: string): string {
	// public/install takes the newest stable release; a candidate has to be named
	const install = (...options: string[]) => {
		if (!isFullRelease(version)) options.push(`--release ${version}`);
		return `curl -fsSL https://neopbx.org/install | sudo bash${options.length ? ` -s -- ${options.join(' ')}` : ''}`;
	};
	const vmRows = r
		? (Object.keys(w.formats) as (keyof Words['formats'])[])
				.map((kind) => ({ what: w.formats[kind], file: r.files.find((f) => f.name === `neopbx-${r.version}-amd64.${kind}`) }))
				.filter((x): x is { what: string; file: ReleaseFile } => !!x.file)
		: [];
	return [
		`<h2 id="server">${esc(w.serverTitle)}</h2>`,
		`<p>${esc(w.serverLead)}</p>`,
		`<h3 id="docker">${esc(w.docker)}</h3>`,
		`<p>${esc(w.dockerText)} ${link(c.docs('/docs/getting-started/install'), w.installGuide)}</p>`,
		codeBlock(c, [install()]),
		`<h3 id="native">${esc(w.native)}</h3>`,
		`<p>${esc(w.nativeText)} ${link(c.docs('/docs/server/native-install'), w.nativeGuide)}</p>`,
		codeBlock(c, [install('--native')]),
		...(vmRows.length ? [`<h3 id="vm-image">${esc(w.vm)}</h3>`, `<p>${esc(w.vmText)} ${link(c.docs('/docs/server/vm-image'), w.vmGuide)}</p>`, fileTable(c, w, vmRows)] : [])
	].join('\n');
}

/**
 * A desktop candidate's lines: that it is one, its version as the packages carry it where
 * that differs from the tag (deb and rpm X.Y.Z~rc.N, Windows numbers only), and how it updates.
 */
function candidateLines(c: DownloadContext, w: Words, r: Release): string[] {
	if (!r.prerelease) return [];
	const m = r.version.match(/^(\d+\.\d+\.\d+)-(.+)$/);
	if (!m) return [`<p>${esc(w.releaseCandidate)}</p>`];
	const [, number, pre] = m;
	return [
		`<p>${esc(w.releaseCandidate)}</p>`,
		`<p>${esc(fill(w.desktopVersions, { deb: `${number}~${pre}`, number, version: r.version }))} ${esc(fill(w.desktopCandidateUpdates, { number }))} ${link(c.docs('/docs/web-caller/desktop-app#updates'), w.desktopUpdates)}</p>`
	];
}

function desktopPart(c: DownloadContext, w: Words, r: Release | null): string {
	const rows = r
		? (Object.keys(w.packages) as (keyof Words['packages'])[])
				.map((kind) => ({ what: w.packages[kind], file: r.files.find((f) => f.name === `neopbx-desktop-${r.version}-${kind}`) }))
				.filter((x): x is { what: string; file: ReleaseFile } => !!x.file)
		: [];
	if (!r || !rows.length) return [`<h2 id="desktop">${esc(w.desktopTitle)}</h2>`, `<p>${esc(w.noDesktop)}</p>`].join('\n');
	return [
		`<h2 id="desktop">${esc(w.desktopTitle)}</h2>`,
		`<p>${esc(fill(w.desktopLead, { version: r.version }))}</p>`,
		...candidateLines(c, w, r),
		`<p>${esc(w.unsigned)}</p>`,
		fileTable(c, w, rows)
	].join('\n');
}

/** The Android app comes with the desktop release, unless its build failed: then the page has no part for it */
function androidPart(c: DownloadContext, w: Words, r: Release | null): string[] {
	const file = r?.files.find((f) => f.name === `neopbx-android-${r.version}-arm64.apk`);
	if (!file) return [];
	return [
		`<h2 id="android">${esc(w.androidTitle)}</h2>`,
		`<p>${esc(w.androidLead)} ${link(c.docs('/docs/web-caller/android-app'), w.androidGuide)}</p>`,
		`<p><strong>${esc(w.androidPreview)}</strong> ${esc(w.androidStops)}</p>`,
		fileTable(c, w, [{ what: w.apk, file }])
	];
}

export function downloadPage(c: DownloadContext): DownloadPage {
	const w = WORDS[c.code] ?? WORDS.en;
	const server = c.releases?.server ?? null;
	const version = c.version;
	const head = [`<h1 class="display">${esc(w.title)}</h1>`];
	if (!version) {
		head.push(`<p class="lead">${esc(w.noRelease)} ${link(c.docs('/docs/getting-started/install'), w.installGuide)}</p>`);
		return { title: w.title, pageTitle: w.title, description: w.description, main: `<div class="prose download">\n${head.join('\n')}\n</div>` };
	}
	const notes = server ? link(server.page, w.notes) : link(`${c.repo}/releases`, w.notes);
	const dated = server ? c.date(server.published) : '';
	head.push(`<p class="lead">${server ? fill(esc(w.release), { version: esc(version), date: esc(dated), notes }) : `NeoPBX ${esc(version)}. ${notes}`}</p>`);
	if (server?.prerelease) head.push(`<p>${esc(w.releaseCandidate)}</p>`);
	const main = [
		...head,
		serverPart(c, w, server, version),
		desktopPart(c, w, c.releases?.desktop ?? null),
		...androidPart(c, w, c.releases?.desktop ?? null),
		`<h2 id="check">${esc(w.checkTitle)}</h2>`,
		`<p>${fill(w.check, { updates: link(c.docs('/docs/server/updates'), w.more) })}</p>`
	].join('\n');
	return { title: w.title, pageTitle: w.title, description: w.description, main: `<div class="prose download">\n${main}\n</div>` };
}
