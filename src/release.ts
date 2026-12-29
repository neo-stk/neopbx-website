// The releases of NeoPBX the site builds for: the newest server release (vX.Y.Z) and the
// newest desktop release (desktop-vX.Y.Z), with their files. A release candidate counts only
// while there is no full release.
// They come from GitHub's API at build time, so the download page and the docs follow a
// new release without an edit. NP_RELEASES_FILE reads them from a file in the API's shape
// instead, to look at the pages for a release that is not out yet.

export interface ReleaseFile {
	name: string;
	size: number;
	url: string;
	/** The file's SHA-256 in hex, or "" when neither GitHub nor the release's own list has it */
	sha256: string;
}

export interface Release {
	/** The version without its "v" or "desktop-v" */
	version: string;
	tag: string;
	prerelease: boolean;
	/** ISO date and time of publishing */
	published: string;
	/** The release's page on GitHub */
	page: string;
	files: ReleaseFile[];
}

export interface Releases {
	server: Release | null;
	desktop: Release | null;
}

interface ApiAsset {
	name: string;
	size: number;
	browser_download_url: string;
	digest?: string | null;
}

interface ApiRelease {
	tag_name: string;
	draft: boolean;
	prerelease: boolean;
	published_at: string | null;
	html_url: string;
	assets?: ApiAsset[];
}

const SERVER_TAG = /^v(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)$/;
const DESKTOP_TAG = /^desktop-v(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)$/;

/** The newest published release whose tag matches, a full one before any candidate, or null */
function newest(list: ApiRelease[], tag: RegExp): Release | null {
	const r = list
		.filter((x) => !x.draft && x.published_at && tag.test(x.tag_name))
		.sort((a, b) => Number(a.prerelease) - Number(b.prerelease) || (a.published_at! < b.published_at! ? 1 : -1))[0];
	if (!r) return null;
	return {
		version: r.tag_name.match(tag)![1],
		tag: r.tag_name,
		prerelease: r.prerelease,
		published: r.published_at!,
		page: r.html_url,
		files: (r.assets ?? []).map((a) => ({
			name: a.name,
			size: a.size,
			url: a.browser_download_url,
			sha256: /^sha256:[0-9a-f]{64}$/.test(a.digest ?? '') ? a.digest!.slice(7) : ''
		}))
	};
}

/** Whether a version is a full release: 1.0.0, but not 1.0.0-rc.1 and not none */
export const isFullRelease = (version: string | null) => !!version && /^\d+\.\d+\.\d+$/.test(version);

/** The server and desktop releases in a list of GitHub's releases */
export function pickReleases(list: unknown[]): Releases {
	const releases = list as ApiRelease[];
	return { server: newest(releases, SERVER_TAG), desktop: newest(releases, DESKTOP_TAG) };
}

/**
 * Fills the SHA-256 of files GitHub gave none for from the release's own list: the server
 * release's SHA256SUMS, the desktop release's manifest.json. Both are signed; the download
 * page tells how to check them.
 */
export function addSums(release: Release, sums: string, format: 'sha256sums' | 'manifest'): void {
	const known = new Map<string, string>();
	if (format === 'sha256sums') {
		for (const line of sums.split('\n')) {
			const m = line.trim().match(/^([0-9a-f]{64})\s+\*?(\S+)$/);
			if (m) known.set(m[2], m[1]);
		}
	} else {
		try {
			const files = (JSON.parse(sums) as { files?: { name?: string; sha256?: string }[] }).files ?? [];
			for (const f of files) if (f.name && /^[0-9a-f]{64}$/.test(f.sha256 ?? '')) known.set(f.name, f.sha256!);
		} catch {
			/* a manifest that does not read leaves the sums out */
		}
	}
	for (const f of release.files) if (!f.sha256) f.sha256 = known.get(f.name) ?? '';
}

/**
 * Keeps what a page says for the build's state: the lines between "::: release" and ":::"
 * only once NeoPBX has a release, those between "::: no-release" and ":::" only while it has
 * none. The marker lines go either way. So a page can say both, and the build after the
 * first release switches it without an edit. kept gets each line it keeps from a block.
 */
export function releaseBlocks(source: string, released: boolean, problem: (text: string) => void, kept?: (line: string) => void): string {
	const out: string[] = [];
	let block: 'release' | 'no-release' | null = null;
	let fence = '';
	for (const line of source.split('\n')) {
		const mark = line.match(/^\s*(`{3,}|~{3,})/)?.[1];
		if (fence) {
			if (mark && mark[0] === fence[0] && mark.length >= fence.length && line.trim() === mark) fence = '';
		} else if (mark) {
			fence = mark;
		} else {
			const open = line.match(/^:::\s*(release|no-release)\s*$/);
			if (open) {
				if (block) problem(`"::: ${open[1]}" inside "::: ${block}"`);
				block = open[1] as 'release' | 'no-release';
				continue;
			}
			if (block && line.trim() === ':::') {
				block = null;
				continue;
			}
		}
		if (block === null || (block === 'release') === released) {
			out.push(line);
			if (block !== null) kept?.(line);
		}
	}
	if (block) problem(`"::: ${block}" has no closing ":::"`);
	return out.join('\n');
}

/**
 * The headings of lines kept from a block, by their text and their own id: a build in the
 * other state does not have them, so content/anchors.json does not keep their ids.
 */
export function blockHeadings(lines: string[]): Set<string> {
	const out = new Set<string>();
	for (const line of lines) {
		const m = line.match(/^#{2,6}\s+(.*?)\s*(?:\{#([\w-]+)[^}]*\})?\s*$/);
		if (!m) continue;
		out.add(m[1].replace(/[`*_]/g, ''));
		if (m[2]) out.add(m[2]);
	}
	return out;
}
