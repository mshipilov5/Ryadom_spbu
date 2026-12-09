import test from 'node:test';
import assert from 'node:assert/strict';
import { articleText, isArticleUrl } from '../src/modules/education/lib/article-markup.ts';

test('article summaries retain formatted text and image descriptions', () => {
  const text = articleText('Текст <strong>жирным</strong><br><img alt="Дерево &amp; сад"><style>p { color: red }</style>');
  assert.equal(text, 'Текст жирным Дерево & сад');
  assert.equal(articleText('## Старый Markdown'), '## Старый Markdown');
});

test('article URLs accept web images and the existing Markdown link types', () => {
  assert.ok(isArticleUrl('https://example.org/image.png', true));
  assert.ok(isArticleUrl('/images/tree.png', true));
  assert.ok(isArticleUrl('#section'));
  assert.ok(isArticleUrl('mailto:editor@example.org'));
  assert.equal(isArticleUrl('mailto:editor@example.org', true), false);
  assert.equal(isArticleUrl('//example.org/tree.png', true), false);
  assert.equal(isArticleUrl('data:image/png;base64,abc', true), false);
});
