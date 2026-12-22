import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { resolve, dirname } from 'node:path';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const load = (rel) => import(pathToFileURL(resolve(root, rel)).href);

const { projectStatusColor, formatProjectStatus } = await load('src/features/projects/utils.ts');
const { taskStatusColor, formatTaskStatus } = await load('src/features/tasks/utils.ts');
const { toClientFormData } = await load('src/features/clients/utils.ts');
const { cn } = await load('src/lib/cn.ts');
const { SITE_CONFIG, NAV_ITEMS } = await load('src/config/site.ts');

test('project status helpers map every status and format labels', () => {
  assert.equal(projectStatusColor('active'), 'text-green-600 bg-green-100');
  assert.equal(projectStatusColor('on_hold'), 'text-orange-600 bg-orange-100');
  assert.equal(projectStatusColor('unknown'), 'text-gray-600 bg-gray-100');
  assert.equal(formatProjectStatus('on_hold'), 'ON HOLD');
});

test('task status helpers map every status and format labels', () => {
  assert.equal(taskStatusColor('completed'), 'text-green-600 bg-green-100');
  assert.equal(taskStatusColor('in_progress'), 'text-blue-600 bg-blue-100');
  assert.equal(taskStatusColor('unknown'), 'text-gray-600 bg-gray-100');
  assert.equal(formatTaskStatus('in_progress'), 'IN PROGRESS');
});

test('toClientFormData normalizes null fields to empty strings', () => {
  const result = toClientFormData({
    id: 1,
    name: 'Acme',
    email: 'a@b.com',
    company: null,
    phone: null,
    address: null,
  });
  assert.deepEqual(result, { name: 'Acme', email: 'a@b.com', company: '', phone: '', address: '' });
});

test('cn joins truthy classes only', () => {
  assert.equal(cn('a', false, null, undefined, 'b'), 'a b');
});

test('site config defines API base URL and navigation items', () => {
  assert.equal(SITE_CONFIG.apiBaseUrl, 'http://127.0.0.1:8000/api');
  assert.deepEqual(NAV_ITEMS.map((item) => item.href), ['/dashboard', '/clients', '/projects', '/tasks']);
});
