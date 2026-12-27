// src/types/book.ts

export interface Book {
  _id?: string;        // id из MongoDB
  title: string;       // название книги
  description: string; // краткое описание
  authors: string;     // автор
  favorite: string;    // пометка «любимая»
  fileCover: string;   // путь к обложке
  fileName: string;    // путь к файлу книги
}
