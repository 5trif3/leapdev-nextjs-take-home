"use client";

import Modal from "@/components/Modal";
import BookForm from "@/components/BookForm";
import { useColorScheme } from "@mui/material/styles";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import CircularProgress from "@mui/material/CircularProgress";
import Header from "@/components/Header";
import { useBooksContext } from "@/hooks/useBooksContextProvider";
import BooksComponent from "@/components/BooksComponent";


export default function Page () {
  const { mode } = useColorScheme();
  const { 
    handleCloseAddBookModal, 
    handleCloseDeleteBookModal,
    handleAddBook,
    handleUpdateBook,
    handleDeleteBook,
    selectedBook,
    isModalOpen,
    deleteBookId
  } = useBooksContext()

  // Waits for mode to load before showing the page. Needs centering
  if (!mode) {
    return <Container sx={{ mx: 'auto', px: 4, py: 8 }}>
      <CircularProgress sx={{ position: 'fixed', top: 0, left: 0}} />
    </Container>;
  }
  return (
    <Container sx={{ mx: 'auto', px: 4, py: 8 }}>
      <Header />
      <BooksComponent />

      {/* If time permits, modals can be placed in another context provider */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseAddBookModal}
        title={selectedBook ? "Edit Book" : "Add New Book"}
      >
        <BookForm
          book={selectedBook}
          onSubmit={selectedBook ? handleUpdateBook : handleAddBook}
          onCancel={handleCloseAddBookModal}
        />
      </Modal>
      
      <Modal
        isOpen={!!deleteBookId}
        onClose={handleCloseDeleteBookModal}
        title={"Delete Book"}
      >
        <Typography>Are you sure you want to delete this book?</Typography>
        <Stack direction='row' mt={4} gap={2}>
          <Button
            color='error'
            variant="contained"
            sx={{ px: 4, py: 2, }}
            onClick={handleDeleteBook}
          >
            Yes
          </Button>
          <Button
            color='primary'
            variant="contained"
            sx={{ px: 4, py: 2, }}
            onClick={handleCloseDeleteBookModal}
          >
            No
          </Button>
        </Stack>
      </Modal>  
    </Container>
  );
}
