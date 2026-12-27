// Tests of the API reference made from a small OpenAPI description.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { apiReference, headingId, operations, REFERENCE, type OpenAPI } from '../src/openapi.ts';

const spec: OpenAPI = {
	openapi: '3.1.0',
	info: { title: 'NeoPBX API', version: 'dev' },
	tags: [{ name: 'users' }, { name: 'departments' }, { name: 'unused' }],
	paths: {
		'/api/users/{id}': {
			get: { operationId: 'getUser', summary: 'Read an account', tags: ['users'], 'x-permission': 'account.view', responses: { '200': { description: 'The account' } } }
		},
		'/api/users/avatars': {
			get: { operationId: 'listAvatars', summary: 'List avatars', tags: ['users'], security: [], responses: { '200': { description: 'The list' } } }
		},
		'/api/users': {
			post: { operationId: 'createUser', summary: 'Add an account.', tags: ['users'], security: [{ session: [] }], 'x-permission': 'account.create', responses: { '201': { description: 'Added' } } },
			get: { operationId: 'listUsers', summary: 'List accounts', tags: ['users'], 'x-permission': 'account.view', responses: { '200': { description: 'The list' } } }
		},
		'/departments/{id}': {
			servers: [{ url: '{origin}/api' }],
			delete: { operationId: 'deleteDepartment', summary: 'Delete a department', tags: ['departments'], 'x-destructive': true, responses: { '204': { description: 'Gone' } } }
		}
	},
	components: { schemas: { Department: { type: 'object', properties: { name: { type: 'string', description: 'The department name' } } } } }
};

test('each tag with operations gets a page under the reference, in the description’s order', () => {
	const { pages, problems } = apiReference(spec, 'en', () => undefined);
	assert.deepEqual(problems, []);
	assert.deepEqual(
		pages.map((p) => [p.slug, p.title]),
		[
			[`${REFERENCE}/users`, 'Accounts'],
			[`${REFERENCE}/departments`, 'Departments'],
			[`${REFERENCE}/schemas`, 'Shared schemas']
		]
	);
	assert.ok(pages.every((p) => p.parent === REFERENCE));
});

test('the route table and operation headings follow path and method order', () => {
	const { pages } = apiReference(spec, 'en', () => undefined);
	const accounts = pages[0].body;
	const routes = ['GET /api/users', 'POST /api/users', 'GET /api/users/avatars', 'GET /api/users/{id}'];
	assert.deepEqual([...accounts.matchAll(/^\| \[([^\]]+)\]\(#[^)]*\)/gm)].map((m) => m[1]), routes);
	assert.deepEqual([...accounts.matchAll(/^## (\w+ \/\S+) \{#/gm)].map((m) => m[1]), routes);
	assert.ok(accounts.includes('| [POST /api/users](#post-api-users) | Add an account. | `account.create` |'));
	assert.ok(accounts.includes('| [GET /api/users/avatars](#get-api-users-avatars) | List avatars |  |'));
});

test('an operation has its whole path, a heading id and its facts', () => {
	const { pages } = apiReference(spec, 'en', () => undefined);
	const departments = pages[1].body;
	assert.match(departments, /^## DELETE \/api\/departments\/\{id\} \{#delete-api-departments-id\}$/m);
	assert.match(departments, /It cannot be undone\./);
	const accounts = pages[0].body;
	assert.match(accounts, /Requires a browser session\. Needs `account\.create`\./);
	assert.match(accounts, /Works without signing in\./);
	assert.doesNotMatch(accounts, /Authorization: Bearer/);
	assert.equal(headingId({ method: 'GET', path: '/api/users' }), 'get-api-users');
});

test('the German list uses translated area titles and descriptions and keeps the same slugs', () => {
	const { pages, areas, problems } = apiReference(spec, 'de', () => undefined);
	assert.deepEqual(problems, []);
	assert.match(areas, /## Bereiche \{#areas\}/);
	assert.ok(areas.includes('| [Konten](/docs/development/api-reference/users) | 4 | Verwalte Konten, ihre Sitzungen und ihren Zugriff auf die Konsole. |'));
	assert.ok(areas.includes('[Abteilungen](/docs/development/api-reference/departments)'));
	assert.doesNotMatch(areas, /unused/);
	assert.equal(pages[0].title, 'Konten');
	assert.match(pages[0].body, /^## Routen \{#routes\}\n\n\| Route \| Was sie macht \| Berechtigung \|$/m);
	assert.equal(operations(spec).length, 5);
});

test('a tag in use needs a title and description in the requested language', () => {
	const unmatched = structuredClone(spec);
	unmatched.tags!.push({ name: 'new-tag', description: 'The description from the OpenAPI file.' });
	unmatched.paths['/api/users'].get = { operationId: 'newOperation', summary: 'A new operation', tags: ['new-tag'], responses: {} };
	const { problems } = apiReference(unmatched, 'de', () => undefined);
	assert.deepEqual(problems, [
		'API area "new-tag" has no de title in src/api-areas.ts',
		'API area "new-tag" has no de description in src/api-areas.ts'
	]);
});

test('an operation without a declared primary tag reports its method and path', () => {
	const unmatched = structuredClone(spec);
	unmatched.tags = unmatched.tags!.filter((tag) => tag.name !== 'departments');
	const { problems } = apiReference(unmatched, 'en', () => undefined);
	assert.deepEqual(problems, ['DELETE /api/departments/{id} has no declared primary tag']);
});
