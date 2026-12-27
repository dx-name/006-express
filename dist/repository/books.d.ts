import type { Book } from "../types/book";
export declare abstract class BooksRepository {
    createBook(book: Book): void;
    getBook(id: number): Book | null;
    getBooks(): Book[];
    updateBook(id: number, updatedBook: Book): void;
    deleteBook(id: number): void;
}
//# sourceMappingURL=books.d.ts.map