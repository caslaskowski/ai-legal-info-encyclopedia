/*
 * Client-side search for the encyclopedia.
 *
 * Design goals: zero dependencies, works on GitHub Pages, and scales
 * comfortably to several hundred entries. The index (search.json) is
 * generated at build time; this script fetches it once, tokenizes the
 * query, and scores each entry by where the terms appear:
 *
 *   title match      × 6      keyword match  × 4
 *   author match     × 4      abstract match × 2
 *   category match   × 2      body match     × 1
 *
 * If the collection ever outgrows this (thousands of entries), swap in
 * Lunr.js or Pagefind — the index format here is already compatible.
 */
(function () {
  var statusEl = document.getElementById('search-status');
  var resultsEl = document.getElementById('search-results');
  var inputEl = document.getElementById('search-q');
  if (!statusEl || !resultsEl || !inputEl) return;

  var params = new URLSearchParams(window.location.search);
  var query = (params.get('q') || '').trim();
  inputEl.value = query;

  if (!query) {
    statusEl.textContent = 'Type a query above to search all published entries.';
    return;
  }

  statusEl.textContent = 'Searching…';

  fetch(window.SEARCH_INDEX_URL)
    .then(function (r) {
      if (!r.ok) throw new Error('Index unavailable (' + r.status + ')');
      return r.json();
    })
    .then(function (index) { render(search(index, query), query); })
    .catch(function (err) {
      statusEl.textContent = 'Search index could not be loaded: ' + err.message +
        '. Try the Contents page instead.';
    });

  function tokenize(s) {
    return s.toLowerCase().split(/[^a-z0-9]+/).filter(function (t) { return t.length > 1; });
  }

  function search(index, q) {
    var terms = tokenize(q);
    if (!terms.length) return [];
    var scored = index.map(function (entry) {
      var fields = {
        title: (entry.title || '').toLowerCase(),
        authors: (entry.authors || '').toLowerCase(),
        keywords: (entry.keywords || []).join(' ').toLowerCase(),
        categories: (entry.categories || []).join(' ').toLowerCase(),
        abstract: (entry.abstract || '').toLowerCase(),
        body: (entry.body || '').toLowerCase()
      };
      var score = 0;
      var matchedTerms = 0;
      terms.forEach(function (t) {
        var hit = 0;
        if (fields.title.indexOf(t) !== -1) hit += 6;
        if (fields.authors.indexOf(t) !== -1) hit += 4;
        if (fields.keywords.indexOf(t) !== -1) hit += 4;
        if (fields.categories.indexOf(t) !== -1) hit += 2;
        if (fields.abstract.indexOf(t) !== -1) hit += 2;
        if (fields.body.indexOf(t) !== -1) hit += 1;
        if (hit > 0) matchedTerms += 1;
        score += hit;
      });
      // Require every term to appear somewhere; boost exact-phrase title hits.
      if (matchedTerms < terms.length) score = 0;
      if (fields.title.indexOf(q.toLowerCase()) !== -1) score += 10;
      return { entry: entry, score: score };
    }).filter(function (r) { return r.score > 0; });

    scored.sort(function (a, b) { return b.score - a.score; });
    return scored.map(function (r) { return r.entry; });
  }

  function snippet(entry, q) {
    var text = entry.abstract || entry.body || '';
    var lower = text.toLowerCase();
    var firstTerm = tokenize(q)[0] || '';
    var at = lower.indexOf(firstTerm);
    if (at === -1 || text.length <= 220) return text.slice(0, 220);
    var start = Math.max(0, at - 60);
    return (start > 0 ? '…' : '') + text.slice(start, start + 220) + '…';
  }

  function render(results, q) {
    resultsEl.textContent = '';
    if (!results.length) {
      statusEl.textContent = 'No entries matched "' + q + '". Try fewer or broader terms, or browse the Contents page.';
      return;
    }
    statusEl.textContent = results.length + (results.length === 1 ? ' entry matches' : ' entries match') + ' "' + q + '".';
    results.forEach(function (entry) {
      var card = document.createElement('article');
      card.className = 'entry-card';

      var h3 = document.createElement('h3');
      h3.className = 'entry-card-title';
      var a = document.createElement('a');
      a.href = entry.url;
      a.textContent = entry.title;
      h3.appendChild(a);

      var authors = document.createElement('p');
      authors.className = 'entry-card-authors smallcaps';
      authors.textContent = entry.authors;

      var meta = document.createElement('p');
      meta.className = 'entry-card-meta mono';
      meta.textContent = 'First published ' + entry.first_published +
        (entry.last_revised !== entry.first_published ? ' · Revised ' + entry.last_revised : '');

      var abs = document.createElement('p');
      abs.className = 'entry-card-abstract';
      abs.textContent = snippet(entry, q);

      card.appendChild(h3);
      card.appendChild(authors);
      card.appendChild(meta);
      card.appendChild(abs);
      resultsEl.appendChild(card);
    });
  }
})();
