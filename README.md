# Books Library

This folder contains the catalog page for the author’s published books and the downloaded PDF files.

## Project links

- GitHub repository: https://github.com/prakashbh/books
- GitHub Pages site: https://prakashbh.github.io/books/

## Structure

- `index.html` — main landing page for the book catalog
- `styles.css` — visual styling for the layout
- `script.js` — renders the book listing from `data/books.js`
- `data/books.json` — metadata for each published book
- `pdf/` — downloadable PDF files

## Notes

- The book page is designed to be easy to host on GitHub Pages.
- Each entry includes a short blurb, publication year, word count, page count, and direct PDF link.
- The catalog includes all 29 supplied PDFs. Years use each edition’s copyright notice, and page counts include every PDF page.
- Word counts are approximate: extracted PDF text is counted using Unicode word tokens (internal apostrophes and hyphens stay within a word), including front matter, headers, footers, and code. Text embedded only in images is not included.
- After pushing to GitHub, enable GitHub Pages in the repository settings if it is not already active, and the site should be available at the URL above.

## Local preview

Open `index.html` directly in your browser. The catalog uses a regular script so it works with both local files and GitHub Pages. After editing `data/books.json`, run `node scripts/build-catalog.cjs` to regenerate `data/books.js` before committing.
