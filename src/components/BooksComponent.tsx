import Grid from "@mui/material/Grid"
import BookCard from "./BookCard"
import React from "react";
import { Book } from "@/types/book";
import { useBooksContext } from "@/hooks/useBooksContextProvider";

// BooksComponent is separated from page.tsx to make page.tsx clean
const BooksComponent = () => {   
    const { books, handleEdit, handleOpenDeleteBookModal } = useBooksContext() 
    return (
        <Grid container gap={4}>
            {books.map((book: Book) => (
                <BookCard
                    key={book.id}
                    book={book}
                    onEdit={handleEdit}
                    onDelete={handleOpenDeleteBookModal}
                />
            ))}
        </Grid>
    )
}

export default BooksComponent