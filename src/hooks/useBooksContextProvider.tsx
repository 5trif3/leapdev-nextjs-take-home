import { Book } from "@/types/book"
import { createContext, Dispatch, ReactNode, SetStateAction, useContext, useState } from "react"
import data from "../../public/data.json";

// Used React.Context to manage and access states and setStates in one Place. Also, this avoids prop drilling
// Furthermore, this can be improved by using useMemo (to prevent multiple renders) and useReducer (to handle multiple setStates)

export type BooksContextType = {
    books: Book[]
    setBooks: Dispatch<SetStateAction<Book[]>>
    handleOpenAddBookModal: () => void
    handleOpenDeleteBookModal: (id: number) => void
    handleEdit: (book: Book) => void
    handleCloseAddBookModal: () => void
    handleCloseDeleteBookModal: () => void
    handleAddBook: (newBook: Partial<Book>) => void,
    handleUpdateBook: (updateBook: Partial<Book>) => void
    handleDeleteBook: () => void
    selectedBook: Book | undefined
    isModalOpen: boolean
    deleteBookId: number | undefined
}

export const BooksContext = createContext<BooksContextType | undefined>(undefined)

export const useBooksContext = () => {
  const context = useContext(BooksContext);
  if (context === undefined) {
    throw new Error('useBooksContext must be used within a BooksContextProvider');
  }
  return context;
};

export const BooksContextProvider = ({ children }: { children: ReactNode}) => {
  const [books, setBooks] = useState<Book[]>(data as Book[]);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [deleteBookId, setDeleteBookId] = useState<number | undefined>(undefined);
  const [selectedBook, setSelectedBook] = useState<Book | undefined>(undefined);

  const handleAddBook = (newBook: Partial<Book>) => {
    const book: Book = {
      ...(newBook as Book),
      id: Math.max(...books.map((b) => b.id)) + 1,
    };
    setBooks([...books, book]);
    setIsModalOpen(false);
  };

  const handleUpdateBook = (updatedBook: Partial<Book>) => {
    setBooks((prevBooks: Book[]) => {
      return prevBooks.map((book) => 
        book.id === updatedBook.id ? {...book, ...updatedBook} : book
      )
    })
    handleCloseAddBookModal()
  };

  const handleOpenDeleteBookModal = (id: number) => {
    setDeleteBookId(id)
  }

  const handleDeleteBook = () => {
    if (!!deleteBookId) {
      setBooks(books.filter((book) => book.id !== deleteBookId));
      setDeleteBookId(undefined)
    }
  };

  const handleEdit = (book: Book) => {
    setSelectedBook(book);
    setIsModalOpen(true);
  };

  const handleCloseAddBookModal = () => {
    setIsModalOpen(false);
    setSelectedBook(undefined);
  }

  const handleCloseDeleteBookModal = () => {
    setDeleteBookId(undefined);
  }

  const handleOpenAddBookModal = () => {
    setSelectedBook(undefined);
    setIsModalOpen(true);
  }

    return (
        <BooksContext.Provider 
          value={{
            books, 
            setBooks,
            handleOpenAddBookModal,
            handleEdit,
            handleOpenDeleteBookModal,
            handleCloseAddBookModal,
            handleCloseDeleteBookModal,
            handleAddBook,
            handleUpdateBook,
            handleDeleteBook,
            selectedBook,
            isModalOpen,
            deleteBookId
          }}
        >
            {children}
        </BooksContext.Provider>
    )
}

