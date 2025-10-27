"use client";

import { ChangeEvent, useState } from "react";
import data from "../../public/data.json";
import BookCard from "@/components/BookCard";
import Modal from "@/components/Modal";
import BookForm from "@/components/BookForm";
import { Book } from "@/types/book";
import { useColorScheme } from "@mui/material/styles";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import ToggleButton from "@mui/material/ToggleButton";
import SettingsBrightnessIcon from '@mui/icons-material/SettingsBrightness';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import CircularProgress from "@mui/material/CircularProgress";


export default function Page () {
  const { mode, setMode } = useColorScheme();
  const [books, setBooks] = useState<Book[]>(data as Book[]);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [deleteBookId, setDeleteBookId] = useState<number | undefined>(undefined);
  const [selectedBook, setSelectedBook] = useState<Book | undefined>(undefined);

  if (!mode) {
    return <Container sx={{ mx: 'auto', px: 4, py: 8 }}>
      <CircularProgress sx={{ position: 'fixed', top: 0, left: 0}} />
    </Container>;
  }

  const handleToggleTheme = (event: ChangeEvent<HTMLInputElement> | any) => {
    event.preventDefault()
    setMode(event.currentTarget.value as 'system' | 'dark' | 'light')
  }

  const handleAddBook = (newBook: Partial<Book>) => {
    const book: Book = {
      ...(newBook as Book),
      id: Math.max(...books.map((b) => b.id)) + 1,
    };
    setBooks([...books, book]);
    setIsModalOpen(false);
  };

  const handleUpdateBook = (updatedBook: Partial<Book>) => {
    
    // setBooks(
    //   books.map((book) =>
    //     book.id === selectedBook?.id ? { ...updatedBook, ...book } : book
    //   )
    // );
    setBooks((prevBooks: Book[]) => {
      return prevBooks.map((book) => 
        book.id === updatedBook.id ? {...book, ...updatedBook} : book
      )
    })
    setIsModalOpen(false);
    setSelectedBook(undefined);
  };

  const handleOpenDeleteModal = (id: number) => {
    setDeleteBookId(id)
  }

  const handleDeleteBook = (id: number) => {
    if (!!id) {
      setBooks(books.filter((book) => book.id !== id));
      setDeleteBookId(undefined)
    }
  };

  const handleEdit = (book: Book) => {
    setSelectedBook(book);
    setIsModalOpen(true);
  };

  const buttons = [
    <ToggleButton value="light" key="light">
      <LightModeIcon />
    </ToggleButton>,
    <ToggleButton value="system" key="system">
      <SettingsBrightnessIcon />
    </ToggleButton>,
    <ToggleButton value="dark" key="dark">
      <DarkModeIcon />
    </ToggleButton>,
  ]

  return (
    <Container sx={{ mx: 'auto', px: 4, py: 8 }}>
      <Box display='flex' alignItems='center' justifyContent='space-between' mb={8}>
        <Typography variant="h1" fontWeight='bold'>Book Gallery</Typography>
        <ToggleButtonGroup 
          color="primary"
          value={mode}
          onChange={handleToggleTheme}
          exclusive
          aria-label="dark-mode"
        >
          {buttons}
        </ToggleButtonGroup>
        {/* <RadioGroup
          value={mode}
          row
          aria-label="Color scheme"
          name="color-scheme-segmented-control"
          onChange={handleToggleTheme}
        >
          <FormControlLabel
            value="light"
            control={
              <Radio
                color="default"
                disableTouchRipple
                checkedIcon={<LightModeIcon />}
                icon={<LightModeIcon />}
              />
            }
            label=""
          />
          <FormControlLabel
            value="system"
            control={
              <Radio
                color="default"
                disableTouchRipple
                checkedIcon={<SettingsBrightnessIcon />}
                icon={<SettingsBrightnessIcon />}
              />
            }
            label=""
          />
          <FormControlLabel
            value="dark"
            control={
              <Radio
                color="default"
                disableTouchRipple
                checkedIcon={<DarkModeIcon />}
                icon={<DarkModeIcon />}
              />
            }
            label=""
          />
        </RadioGroup> */}
        <Button
          variant="contained"
          color="primary"
          sx={{ px: 6, py: 2, }}
          onClick={() => {
            setSelectedBook(undefined);
            setIsModalOpen(true);
          }}
        >
          Add New Book
        </Button>
      </Box>
      
      <Box>
        <Grid container columns={{xs: 1, md: 2, lg: 3, xl: 4}} gap={6}>
          {books.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              onEdit={handleEdit}
              onDelete={handleOpenDeleteModal}
            />
          ))}
        </Grid>
      </Box>

      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedBook(undefined);
        }}
        title={selectedBook ? "Edit Book" : "Add New Book"}
      >
        <BookForm
          book={selectedBook}
          onSubmit={selectedBook ? handleUpdateBook : handleAddBook}
          onCancel={() => {
            setIsModalOpen(false);
            setSelectedBook(undefined);
          }}
        />
      </Modal>
      
      <Modal
        isOpen={!!deleteBookId}
        onClose={() => {
          setDeleteBookId(undefined);
        }}
        title={"Delete Book"}
      >
        <Typography>Are you sure you want to delete this book?</Typography>
        <Stack direction='row' mt={4} gap={2}>
          <Button
            color='error'
            variant="contained"
            sx={{ px: 4, py: 2, }}
            onClick={() => handleDeleteBook(deleteBookId!)}
          >
            Yes
          </Button>
          <Button
            color='primary'
            variant="contained"
            sx={{ px: 4, py: 2, }}
            onClick={() => {
              setDeleteBookId(undefined)
            }}
          >
            No
          </Button>
        </Stack>
      </Modal>  
    </Container>
  );
}
