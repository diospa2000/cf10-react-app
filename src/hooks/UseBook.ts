import {useContext, useState} from 'react';
import type {Book} from "../context/BookContext.ts";
import {BookContext} from "../context/BookContext.ts";

export const UseBook = () => {

    const InitialBooks = useContext(BookContext);
    const [books, setBooks] = useState<Book[]>(InitialBooks);
    const [book, setBook] = useState<Book>({
        id: "",
        title: "",
        author: "",
        isFinished: false
    });

    const addBook = (title: string, author: string) => {

        const newBook = {
            id:  crypto.randomUUID(),
            title: title,
            author: author,
            isFinished: false,
        }
        setBook(newBook);

        setBooks([...books, newBook]);

    }

    const removeBook = (id: string) => {
        setBooks(prev => prev.filter((book) => book.id !== id))
    }

    const toggleBook = (id: string) => {
        setBooks((prev) =>
            prev.map((book) =>
            book.id === id ? {...book, isFinished: !book.isFinished } : book
            )
        );
    }

    return{
        books: books,
        book: book,
        addBook,
        removeBook,
        toggleBook,
        setBook,

    }

}