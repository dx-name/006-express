const fs = require('fs');
const path = require('path');
const Book = require('../domain/book');

const DATA_DIR = '/data';
const DATA_FILE = path.join(DATA_DIR, 'books.json');

let books = [];

function load() {
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    const raw = fs.readFileSync(DATA_FILE, 'utf-8');
    books = JSON.parse(raw).map(item => new Book(item));
  } catch (e) {
    books = [];
  }
}

function save() {
  fs.writeFileSync(DATA_FILE, JSON.stringify(books, null, 2));
}

load();

const booksDb = {
  getAll() {
    return books;
  },

  getById(id) {
    return books.find(book => book.id === id) || null;
  },

  create(data) {
    const book = new Book(data);
    books.push(book);
    save();
    return book;
  },

  update(id, data) {
    const index = books.findIndex(book => book.id === id);
    if (index === -1) return null;

    books[index] = new Book({ ...books[index], ...data, id });
    save();
    return books[index];
  },

  delete(id) {
    const index = books.findIndex(book => book.id === id);
    if (index === -1) return false;

    books.splice(index, 1);
    save();
    return true;
  }
};

module.exports = booksDb;
