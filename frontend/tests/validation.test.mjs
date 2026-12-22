import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { resolve, dirname } from 'node:path';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const load = (rel) => import(pathToFileURL(resolve(root, rel)).href);

const { validateClientForm } = await load('src/features/clients/schemas/clientSchemas.ts');
const { validateProjectForm } = await load('src/features/projects/schemas/projectSchemas.ts');
const { validateTaskForm } = await load('src/features/tasks/schemas/taskSchemas.ts');
const { validateLogin, validateRegister } = await load('src/features/auth/schemas/authSchemas.ts');

test('validateClientForm: requires name and rejects invalid email', () => {
  assert.equal(validateClientForm({ name: '', email: 'bad', company: '', phone: '', address: '' }).name, 'Name is required');
  assert.match(validateClientForm({ name: 'Acme', email: 'bad', company: '', phone: '', address: '' }).email, /Invalid email/);
  assert.deepEqual(validateClientForm({ name: 'Acme', email: 'a@b.com', company: '', phone: '', address: '' }), {});
});

test('validateClientForm: enforces max lengths', () => {
  const long = 'x'.repeat(256);
  const errors = validateClientForm({ name: long, email: '', company: long, phone: long, address: '' });
  assert.ok(errors.name && errors.company && errors.phone);
});

test('validateProjectForm: requires client and name, checks date order', () => {
  const base = { client_id: '1', name: 'Site', description: '', status: 'planning', start_date: '2026-01-01', end_date: '2026-06-01' };
  assert.deepEqual(validateProjectForm(base), {});
  assert.ok(validateProjectForm({ ...base, client_id: '' }).client_id);
  assert.ok(validateProjectForm({ ...base, name: '  ' }).name);
  assert.ok(validateProjectForm({ ...base, end_date: '2025-12-31' }).end_date);
});

test('validateTaskForm: requires project and title', () => {
  const base = { project_id: '1', title: 'Do work', description: '', status: 'todo', due_date: '' };
  assert.deepEqual(validateTaskForm(base), {});
  assert.ok(validateTaskForm({ ...base, project_id: '' }).project_id);
  assert.ok(validateTaskForm({ ...base, title: '' }).title);
});

test('validateLogin / validateRegister: enforce required fields and password match', () => {
  assert.deepEqual(validateLogin({ email: 'a@b.com', password: 'secret' }), {});
  assert.ok(validateLogin({ email: '', password: '' }).email);
  assert.ok(validateLogin({ email: '', password: '' }).password);

  const ok = { name: 'Jane', email: 'a@b.com', password: 'secret', password_confirmation: 'secret' };
  assert.deepEqual(validateRegister(ok), {});
  assert.ok(validateRegister({ ...ok, password_confirmation: 'nope' }).password_confirmation);
  assert.ok(validateRegister({ ...ok, name: '' }).name);
});
