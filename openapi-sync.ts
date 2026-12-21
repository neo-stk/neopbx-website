// Copies the OpenAPI description of NeoPBX's HTTP API from a checkout of the product into
// content/openapi.json, the file the build makes the API reference from (src/openapi.ts).
//
//   node openapi-sync.ts <neopbx-checkout> [<git-ref>]
//
// With a Git ref, read the file from that ref without changing the product checkout.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const [checkout, ref] = process.argv.slice(2);
const source = 'neopbx-server/openapi/openapi.json';
if (!checkout) {
	console.error('Usage: node openapi-sync.ts <neopbx-checkout> [<git-ref>]');
	process.exit(2);
}
const from = ref ? `${ref}:${source}` : path.join(checkout, source);
let data: Buffer;
if (ref) {
	try {
		data = execFileSync('git', ['-C', checkout, 'show', '--no-textconv', '--end-of-options', from], {
			stdio: ['ignore', 'pipe', 'pipe'],
			maxBuffer: 16 * 1024 * 1024
		});
	} catch {
		console.error(`Could not read ${from} from the product checkout. Fetch the ref and check that it contains the OpenAPI file.`);
		process.exit(1);
	}
} else {
	if (!fs.existsSync(path.join(checkout, 'neopbx-server', 'go.mod'))) {
		console.error(`${checkout} has no neopbx-server/go.mod: give the folder of a checkout of neo-stk/neopbx`);
		process.exit(2);
	}
	if (!fs.existsSync(from)) {
		console.log(`${from} does not exist: there is nothing to copy.`);
		process.exit(0);
	}
	data = fs.readFileSync(from);
}
let spec: { openapi?: string; paths?: Record<string, unknown> };
try {
	spec = JSON.parse(data.toString('utf8'));
} catch (e) {
	console.error(`${from}: not JSON: ${(e as Error).message}`);
	process.exit(1);
}
if (!spec.openapi?.startsWith('3.1') || !spec.paths) {
	console.error(`${from}: not an OpenAPI 3.1 description`);
	process.exit(1);
}
const to = path.join(root, 'content', 'openapi.json');
const before = fs.existsSync(to) ? fs.readFileSync(to) : undefined;
fs.writeFileSync(to, data);
console.log(before?.equals(data) ? 'content/openapi.json is the same as before' : `Copied ${Object.keys(spec.paths).length} paths to content/openapi.json`);
