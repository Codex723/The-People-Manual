import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { site, categories, books } from '../src/content.js';

const publicFile = (p) => fileURLToPath(new URL(`../public${p}`, import.meta.url));

test('catalogue categories are unique and complete', () => {
  const ids = categories.map(([id]) => id);
  assert.equal(new Set(ids).size, ids.length);
  for (const [id, name, blurb] of categories) {
    assert.ok(id && name && blurb, `category ${id} is incomplete`);
    assert.ok(existsSync(publicFile(`/images/${id}.jpg`)), `missing image for ${id}`);
  }
});

test('every book points at real categories and an existing cover', () => {
  const ids = new Set(categories.map(([id]) => id));
  assert.ok(books.length > 0);
  for (const book of books) {
    assert.ok(ids.has(book.cat), `${book.title}: unknown category ${book.cat}`);
    for (const extra of book.also ?? []) assert.ok(ids.has(extra), `${book.title}: unknown category ${extra}`);
    assert.ok(existsSync(publicFile(book.cover)), `${book.title}: missing cover ${book.cover}`);
    assert.ok(Number(book.pages) > 0, `${book.title}: page count must be positive`);
    assert.ok(book.chapters.length > 0 && book.learn.length > 0);
  }
});

test('a book is only buyable with both a price and an https link', () => {
  for (const book of books) {
    assert.equal(Boolean(book.price), Boolean(book.whopUrl), `${book.title}: price and buy link must appear together`);
    if (book.whopUrl) assert.match(book.whopUrl, /^https:\/\//);
  }
});

test('site links are https and unconnected contact stays empty', () => {
  assert.match(site.libraryUrl, /^https:\/\//);
  if (site.formEndpoint) assert.match(site.formEndpoint, /^https:\/\//);
});
