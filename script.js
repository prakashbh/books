const catalogStatus = document.querySelector('#catalog-status');

const formatWords = (count) => {
  return new Intl.NumberFormat('en-IN').format(count);
};

const formatYear = (value) => {
  return value || 'Online';
};

const timelinePosition = (index, columns) => {
  const row = Math.floor(index / columns);
  const offset = index % columns;
  const column = row % 2 === 0 ? offset + 1 : columns - offset;
  return [row + 1, column];
};

const renderTimeline = (books) => {
  const counts = new Map();
  for (const book of books) {
    const year = Number(book.published);
    if (Number.isInteger(year) && year > 0) {
      counts.set(year, (counts.get(year) ?? 0) + 1);
    }
  }

  const years = [...counts.keys()].sort((first, second) => first - second);
  if (!years.length) return;

  const start = years[0];
  const end = years.at(-1);
  const timeline = document.querySelector('#timeline-years');
  document.querySelector('#timeline-caption').textContent =
    `Starting in ${start} · Books published per year`;

  timeline.innerHTML = Array.from({ length: end - start + 1 }, (_, index) => {
    const year = start + index;
    const count = counts.get(year) ?? 0;
    const [wideRow, wideColumn] = timelinePosition(index, 4);
    const [narrowRow, narrowColumn] = timelinePosition(index, 2);
    return `
      <li class="timeline-year"
          style="--wide-row: ${wideRow}; --wide-column: ${wideColumn}; --narrow-row: ${narrowRow}; --narrow-column: ${narrowColumn};">
        <time class="timeline-date" datetime="${year}">${year}</time>
        <span class="timeline-marker" aria-hidden="true"></span>
        <span class="timeline-count">${count} ${count === 1 ? 'book' : 'books'}</span>
      </li>
    `;
  }).join('');
  timeline.closest('.publication-timeline').hidden = false;
};

const renderBooks = (books) => {
  if (!books.length) {
    catalogStatus.textContent = 'No books have been added yet.';
    catalogStatus.hidden = false;
    return;
  }

  const totalWords = books.reduce((sum, book) => sum + Number(book.words || 0), 0);
  const latestYear = books.reduce((max, book) => {
    const year = Number(book.published || 0);
    return year > max ? year : max;
  }, 0);

  document.querySelector('#book-count').textContent = books.length;
  document.querySelector('#total-words').textContent = formatWords(totalWords);
  document.querySelector('#latest-year').textContent = latestYear ? latestYear : '—';

  renderTimeline(books);

  for (const grid of document.querySelectorAll('.catalog-section .book-grid')) {
    const category = grid.id.replace(/-books$/, '');
    const sectionBooks = books.filter((book) => book.category === category);
    if (category === 'a-to-z') {
      sectionBooks.sort((first, second) => first.published - second.published);
    }
    grid.innerHTML = sectionBooks.map(renderBook).join('');
  }
};

const renderBook = (book) =>
  `
        <article class="book-card">
          <header class="book-cover">
            <h3 class="book-title">${book.title}</h3>
            <span class="book-year">${formatYear(book.published)}</span>
          </header>
          <div class="book-body">

            ${book.blurb ? `<p class="book-blurb">${book.blurb}</p>` : ''}

            ${book.words != null && book.pages != null ? `<div class="meta" aria-label="Book stats">
              <div class="meta-item">
                <span class="key">Approx. words</span>
                <span class="value">${formatWords(book.words)}</span>
              </div>
              <div class="meta-item">
                <span class="key">Pages</span>
                <span class="value">${book.pages}</span>
              </div>
              <div class="meta-item">
                <span class="key">Format</span>
                <span class="value">${book.format}</span>
              </div>
            </div>` : ''}

            <div class="book-actions">
              <a class="download-link" href="${book.url ?? book.file}" target="_blank" rel="noreferrer noopener">${book.url ? 'Read Online' : 'Download PDF'}</a>
            </div>
          </div>
        </article>
  `;

try {
  if (!window.bookCatalog || !Array.isArray(window.bookCatalog.books)) {
    throw new Error('Unable to load the book data file.');
  }
  renderBooks(window.bookCatalog.books);
} catch (error) {
  console.error(error);
  catalogStatus.textContent = 'The book catalog is temporarily unavailable.';
  catalogStatus.hidden = false;
}
