// End-to-end check of the REST API. Start the server first (npm start), seed the DB (npm run seed), then:
//   node smoke-test.mjs            (or: API_URL=http://localhost:5000 node smoke-test.mjs)
import assert from 'node:assert/strict';

const BASE = process.env.API_URL || 'http://localhost:5000';
let passed = 0;

const call = async (method, path, { token, body } = {}) => {
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    body: body ? JSON.stringify(body) : undefined
  });
  const text = await res.text();
  let data; try { data = JSON.parse(text); } catch { data = text; }
  return { status: res.status, data };
};
const check = (name, fn) => fn().then(() => { passed++; console.log(`  ok  ${name}`); }).catch((e) => { console.error(`FAIL  ${name}\n      ${e.message}`); process.exitCode = 1; });

const stamp = Date.now();
const user = { name: 'Test User', email: `test${stamp}@example.com`, password: 'secret123' };
let token, other, bookId, reviewId;

console.log(`Testing ${BASE}`);

await check('health route responds', async () => {
  const r = await call('GET', '/'); assert.equal(r.status, 200);
});

await check('GET /api/books returns paginated list with ratings', async () => {
  const r = await call('GET', '/api/books?limit=5');
  assert.equal(r.status, 200);
  assert.equal(r.data.books.length, 5);
  assert.ok(r.data.total >= 12 && r.data.pages >= 3);
  assert.ok('avgRating' in r.data.books[0] && 'reviewCount' in r.data.books[0]);
  bookId = r.data.books[0]._id;
});
await check('search by title/author', async () => {
  const r = await call('GET', '/api/books?search=habit');
  assert.equal(r.data.books.length, 1); assert.equal(r.data.books[0].title, 'Atomic Habits');
  const a = await call('GET', '/api/books?search=orwell');
  assert.equal(a.data.books[0].title, '1984');
  const bad = await call('GET', '/api/books?search=' + encodeURIComponent('(.*'));
  assert.equal(bad.status, 200); // regex chars are escaped, not executed
});
await check('filter by genre and list genres', async () => {
  const g = await call('GET', '/api/books/genres'); assert.ok(g.data.includes('Fiction'));
  const r = await call('GET', '/api/books?genre=Fiction');
  assert.ok(r.data.books.length >= 3 && r.data.books.every((b) => b.genre === 'Fiction'));
});
await check('sort by rating puts best-rated first', async () => {
  const r = await call('GET', '/api/books?sort=rating');
  assert.ok(r.data.books[0].avgRating >= r.data.books[1].avgRating);
});

await check('register validates input', async () => {
  assert.equal((await call('POST', '/api/auth/register', { body: { email: 'x@y.com' } })).status, 400);
  assert.equal((await call('POST', '/api/auth/register', { body: { ...user, email: 'nope' } })).status, 400);
  assert.equal((await call('POST', '/api/auth/register', { body: { ...user, password: '123' } })).status, 400);
});
await check('register creates user + token and never leaks password', async () => {
  const r = await call('POST', '/api/auth/register', { body: user });
  assert.equal(r.status, 201); assert.ok(r.data.token);
  assert.ok(!JSON.stringify(r.data).includes('password'));
  token = r.data.token;
});
await check('duplicate email rejected (409)', async () => {
  assert.equal((await call('POST', '/api/auth/register', { body: user })).status, 409);
});
await check('login: wrong password 401, right password 200', async () => {
  assert.equal((await call('POST', '/api/auth/login', { body: { email: user.email, password: 'wrong' } })).status, 401);
  const r = await call('POST', '/api/auth/login', { body: { email: user.email.toUpperCase(), password: user.password } });
  assert.equal(r.status, 200); assert.ok(r.data.token);
});
await check('/api/auth/me requires a valid token', async () => {
  assert.equal((await call('GET', '/api/auth/me')).status, 401);
  assert.equal((await call('GET', '/api/auth/me', { token: token + 'x' })).status, 401);
  const r = await call('GET', '/api/auth/me', { token });
  assert.equal(r.status, 200); assert.equal(r.data.user.email, user.email);
});

await check('book detail: 200 / 400 bad id / 404 unknown', async () => {
  const r = await call('GET', `/api/books/${bookId}`);
  assert.equal(r.status, 200); assert.ok(Array.isArray(r.data.reviews));
  assert.equal((await call('GET', '/api/books/not-an-id')).status, 400);
  assert.equal((await call('GET', '/api/books/64b7f0f0f0f0f0f0f0f0f0f0')).status, 404);
});
await check('adding a book requires login', async () => {
  const body = { title: 'Test Book', author: 'Me', genre: 'Testing', year: 2024 };
  assert.equal((await call('POST', '/api/books', { body })).status, 401);
  assert.equal((await call('POST', '/api/books', { token, body: { title: 'x' } })).status, 400);
  const r = await call('POST', '/api/books', { token, body });
  assert.equal(r.status, 201); bookId = r.data._id;
});

await check('create review: needs login, valid rating, one per user per book', async () => {
  assert.equal((await call('POST', '/api/reviews', { body: { bookId, rating: 4 } })).status, 401);
  assert.equal((await call('POST', '/api/reviews', { token, body: { bookId, rating: 6 } })).status, 400);
  assert.equal((await call('POST', '/api/reviews', { token, body: { bookId, rating: 2.5 } })).status, 400);
  const r = await call('POST', '/api/reviews', { token, body: { bookId, rating: 4, comment: 'Nice' } });
  assert.equal(r.status, 201); reviewId = r.data._id;
  assert.equal((await call('POST', '/api/reviews', { token, body: { bookId, rating: 5 } })).status, 409);
});
await check('review shows on book with average rating', async () => {
  const r = await call('GET', `/api/books/${bookId}`);
  assert.equal(r.data.reviewCount, 1); assert.equal(r.data.avgRating, 4);
  assert.equal(r.data.reviews[0].userId.name, 'Test User');
});
await check('edit own review updates rating + average', async () => {
  const r = await call('PUT', `/api/reviews/${reviewId}`, { token, body: { rating: 2, comment: 'Changed my mind' } });
  assert.equal(r.status, 200); assert.equal(r.data.rating, 2);
  assert.equal((await call('GET', `/api/books/${bookId}`)).data.avgRating, 2);
});
await check("cannot edit or delete someone else's review (403)", async () => {
  const o = await call('POST', '/api/auth/login', { body: { email: 'demo@bookreview.com', password: 'demo1234' } });
  other = o.data.token; assert.ok(other);
  assert.equal((await call('PUT', `/api/reviews/${reviewId}`, { token: other, body: { rating: 1 } })).status, 403);
  assert.equal((await call('DELETE', `/api/reviews/${reviewId}`, { token: other })).status, 403);
});
await check('my reviews list', async () => {
  const r = await call('GET', '/api/reviews/mine', { token });
  assert.equal(r.data.length, 1); assert.equal(r.data[0].bookId.title, 'Test Book');
});
await check('delete own review removes it', async () => {
  assert.equal((await call('DELETE', `/api/reviews/${reviewId}`, { token })).status, 200);
  const r = await call('GET', `/api/books/${bookId}`);
  assert.equal(r.data.reviewCount, 0); assert.equal(r.data.avgRating, null);
  assert.equal((await call('DELETE', `/api/reviews/${reviewId}`, { token })).status, 404);
});
await check('unknown route gives JSON 404; malformed JSON gives 400', async () => {
  assert.equal((await call('GET', '/api/nope')).status, 404);
  const res = await fetch(`${BASE}/api/auth/login`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{bad' });
  assert.equal(res.status, 400);
});

console.log(process.exitCode ? `\nSome checks failed (${passed} passed)` : `\nAll ${passed} checks passed`);
