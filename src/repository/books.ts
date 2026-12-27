// src/repository/books.ts

import type { Book } from "../types/book";

export abstract class BooksRepository {
  createBook(book: Book): void {}

  getBook(id: number): Book | null {
    return null;
  }

  getBooks(): Book[] {
    return [];
  }

  updateBook(id: number, updatedBook: Book): void {}

  deleteBook(id: number): void {}
}
