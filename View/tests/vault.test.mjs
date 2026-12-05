import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { createVault } from '../scripts/vault.mjs';

async function fixture(t, files) {
  const directory = await mkdtemp(path.join(tmpdir(), 'developer-vault-'));
  t.after(() => rm(directory, { recursive: true, force: true }));
  for (const [name, content] of Object.entries(files)) {
    const file = path.join(directory, name);
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, content);
  }
  return directory;
}

test('resolve aliases, headings, relative Markdown links, backlinks and unique undirected edges', async (t) => {
  const directory = await fixture(t, {
    'Stack.md': '[[Pasta/Nota|Uma nota]]\n[[Pasta/Nota#Introdução]]\n#Main',
    'Pasta/Nota.md': '# Introdução\n[Voltar](../Stack.md)\n[[Outra]]\n#Library',
    'Pasta/Outra.md': 'Outra nota.',
  });
  const vault = await createVault(directory);
  assert.equal(vault.notes.length, 3);
  assert.equal(vault.links.length, 2);
  assert.deepEqual(vault.unresolved, []);
  const root = vault.notes.find((note) => note.id === 'Stack');
  assert.equal(root.category, 'Main');
  assert.match(root.html, /note=Pasta%2FNota/);
  assert.match(root.html, /heading=introducao/);
  assert.match(root.html, />Uma nota<\/a>/);
  const note = vault.notes.find((note) => note.id === 'Pasta/Nota');
  assert.match(note.html, /id="introducao"/);
  assert.deepEqual(note.backlinks, ['Stack']);
  assert.equal(note.category, 'Library');
});

test('code samples do not create links or categories; tables and code remain readable', async (t) => {
  const directory = await fixture(t, {
    'Example.md': '`[[Missing]] #Main`\n\n```js\nconst sample = "[[Missing]] #Framework";\n```\n\n| Comando | Função |\n| --- | --- |\n| `pwd` | Diretório atual |',
  });
  const vault = await createVault(directory);
  assert.equal(vault.links.length, 0);
  assert.deepEqual(vault.unresolved, []);
  assert.equal(vault.notes[0].category, 'Note');
  assert.match(vault.notes[0].html, /<table>/);
  assert.match(vault.notes[0].html, /<pre><code class="language-js">/);
  assert.match(vault.notes[0].html, /\[\[Missing\]\]/);
});

test('unsafe HTML, event handlers and script URLs cannot reach the note reader', async (t) => {
  const directory = await fixture(t, {
    'Unsafe.md': '<script>alert(1)</script>\n\n<img src="x" onerror="alert(1)">\n\n[unsafe](javascript:alert%281%29)\n\n[[Other|<img src=x onerror=alert(1)>]]',
    'Other.md': 'Uma nota segura.',
  });
  const { notes } = await createVault(directory);
  const html = notes.find((note) => note.id === 'Unsafe').html;
  assert.doesNotMatch(html, /<script|onerror=\"|href="javascript:/i);
  assert.match(html, /&lt;img/);
});

test('new, renamed and deleted notes are reflected on the next generation', async (t) => {
  const directory = await fixture(t, { 'Stack.md': '[[New]]\n#Main' });
  let vault = await createVault(directory);
  assert.equal(vault.unresolved.length, 1);
  await writeFile(path.join(directory, 'New.md'), '[[Stack]]');
  vault = await createVault(directory);
  assert.equal(vault.notes.length, 2);
  assert.equal(vault.links.length, 1);
  assert.equal(vault.unresolved.length, 0);
  await rm(path.join(directory, 'New.md'));
  await writeFile(path.join(directory, 'Renamed.md'), '[[Stack]]');
  vault = await createVault(directory);
  assert.ok(vault.notes.some((note) => note.id === 'Renamed'));
  assert.ok(!vault.notes.some((note) => note.id === 'New'));
  await rm(path.join(directory, 'Renamed.md'));
  assert.equal((await createVault(directory)).notes.length, 1);
});

test('local note images resolve under a Pages subpath without creating graph edges', async (t) => {
  const directory = await fixture(t, {
    'React.md': '![Estado e interface](../View/assets/notes/Frontend/react.png "Fluxo do React")\n\n![Remota](https://example.com/image.png)\n\n![Inválida](javascript:alert%281%29)',
    'Nested/Example.md': '![Diagrama](../../View/assets/notes/AI/agente.png)',
  });
  const vault = await createVault(directory);
  const html = vault.notes.find((note) => note.id === 'React').html;
  assert.match(html, /src="assets\/notes\/Frontend\/react.png"/);
  assert.match(html, /alt="Estado e interface" title="Fluxo do React"/);
  assert.match(html, /src="https:\/\/example.com\/image.png"/);
  assert.doesNotMatch(html, /src="javascript:/);
  assert.equal(new URL('assets/notes/Frontend/react.png', 'https://example.com/DeveloperVault/').pathname, '/DeveloperVault/assets/notes/Frontend/react.png');
  assert.match(vault.notes.find((note) => note.id === 'Nested/Example').html, /src="assets\/notes\/AI\/agente.png"/);
  assert.equal(vault.links.length, 0);
  assert.deepEqual(vault.unresolved, []);
});

test('Obsidian image dimensions keep logos compact with clean accessible labels', async (t) => {
  const directory = await fixture(t, {
    'React.md': '![Logo de React|24x24](../View/assets/icons/react.svg) [React — site oficial](https://react.dev/)\n\n![Diagrama|640](../View/assets/notes/Frontend/react.png)\n\n![Texto | livre](https://example.com/image.png)',
  });
  const vault = await createVault(directory);
  const html = vault.notes[0].html;
  assert.match(html, /src="assets\/icons\/react.svg" alt="Logo de React" width="24" height="24" class="technology-icon"/);
  assert.match(html, /alt="Diagrama" width="640"/);
  assert.match(html, /alt="Texto \| livre"/);
  assert.doesNotMatch(html, /alt="Logo de React\|/);
  assert.match(html, /href="https:\/\/react.dev\/" target="_blank" rel="noopener noreferrer"/);
  assert.equal(vault.links.length, 0);
  assert.deepEqual(vault.unresolved, []);
});

test('hidden folders are excluded and ambiguous titles do not silently link to the wrong note', async (t) => {
  const directory = await fixture(t, {
    'Stack.md': '[[Note]]\n[[A/Note]]',
    'A/Note.md': 'Primeira.',
    'B/Note.md': 'Segunda.',
    '.private/Secret.md': 'Não publicar.',
  });
  const vault = await createVault(directory);
  assert.equal(vault.notes.length, 3);
  assert.deepEqual(vault.unresolved, [{ note: 'Stack', target: 'Note' }]);
  assert.equal(vault.links.length, 1);
});
