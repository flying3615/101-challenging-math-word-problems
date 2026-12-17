import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

for (let book = 1; book <= 6; book++) {
  const html = await readFile(new URL(`../practice/book-${book}/index.html`, import.meta.url), 'utf8');
  const norm = html.match(/function norm\(s\)\{.*?\}\n/)[0];
  const fn = html.match(/function answerMatches\(given,answer\)\{.*?\n/)[0];
  const answerMatches = new Function(`${norm}${fn}return answerMatches;`)();
  const label = `Book ${book}`;

  assert.equal(answerMatches('1', '180 lemons'), false, `${label}: a digit contained in the answer must not count as correct.`);
  assert.equal(answerMatches('18', '180 lemons'), false, `${label}: a prefix of the answer must not count as correct.`);
  assert.equal(answerMatches('0', '180 lemons'), false, `${label}: a suffix of the answer must not count as correct.`);
  assert.equal(answerMatches('180', '180 lemons'), true, `${label}: bare number should be accepted.`);
  assert.equal(answerMatches('180 lemons', '180 lemons'), true, `${label}: full answer should be accepted.`);
  assert.equal(answerMatches('$4', '(a) $4; (b) 3 pens'), false, `${label}: partial multi-part answer must not count.`);
  assert.equal(answerMatches('4, 3', '(a) $4; (b) 3 pens'), true, `${label}: all parts should be accepted.`);
  assert.equal(answerMatches('135', '135 cm2'), true, `${label}: unit exponent must not be required.`);
  assert.equal(answerMatches('63504', '63,504 cm³'), true, `${label}: thousands separators should be ignored.`);
  assert.equal(answerMatches('3/8', '3/8 kg'), true, `${label}: fractions should be accepted.`);
  assert.equal(answerMatches('3', '3/8 kg'), false, `${label}: numerator alone must not count.`);
}

console.log('PASS: answer matching is strict across all books.');
