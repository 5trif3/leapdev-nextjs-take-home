"use client";

import { Book } from "@/types/book";
import FormControl from "@mui/material/FormControl";
import { FormEvent, useState } from "react";
import TextField from "@mui/material/TextField";
import Stack from "@mui/material/Stack";
import { NumericFormat } from "react-number-format";
import Button from "@mui/material/Button";

interface BookFormProps {
  book?: Book;
  onSubmit: (book: Partial<Book>) => void;
  onCancel: () => void;
}

export default function BookForm({ book, onSubmit, onCancel }: BookFormProps) {
  const [formData, setFormData] = useState<Partial<Book>>(
    book ?? {
      title: "",
      author: "",
      price: 0,
      currency: "AUD",
      isbn: "",
      publicationDate: "",
      genres: [],
      publisher: "",
      description: "",
      coverImage: "",
      pages: 0,
      stock: 0,
      rating: 0,
    }
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit}>
      <FormControl sx={{ mt: 1, width: '100%' }}>
        <TextField 
          id="title" 
          label="Title"
          variant='outlined'
          aria-describedby="input-title" 
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          required
          fullWidth
        />
      </FormControl>

      <FormControl sx={{ mt: 1, width: '100%' }}>
        <TextField 
          id="author" 
          label="Author"
          variant='outlined'
          aria-describedby="input-author" 
          value={formData.author}
          onChange={(e) => setFormData({ ...formData, author: e.target.value })}
          required
          fullWidth
        />
      </FormControl>

      <FormControl sx={{ mt: 1, width: '100%' }}>
        <NumericFormat
          id="rating" 
          label="Rating"
          variant='outlined'
          aria-describedby="input-rating" 
          value={formData.rating}
          onChange={(e) => setFormData({ ...formData, rating: parseFloat(e.target.value) })}
          customInput={TextField}
          required
          fullWidth
          fixedDecimalScale
          decimalScale={1}
          allowLeadingZeros
          isAllowed={({ floatValue }) => {
            return floatValue ? floatValue <= 5 || floatValue <= 0 : true
          }}
        />
      </FormControl>

      <Stack direction="row" width="100%" spacing={2} mt={1}>
        <FormControl sx={{ mt: 1, width: '100%' }}>
          <NumericFormat
            id="price" 
            label="Price"
            variant='outlined'
            aria-describedby="input-price" 
            value={formData.price}
            onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })}
            customInput={TextField}
            required
            fullWidth
            decimalScale={2}
            allowLeadingZeros
          />
        </FormControl>
        {/* <div>
          <label
            htmlFor="price"
            className="block text-sm font-medium text-gray-700"
          >
            Price
          </label>
          <input
            type="number"
            id="price"
            value={formData.price}
            onChange={(e) =>
              setFormData({ ...formData, price: parseFloat(e.target.value) })
            }
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            required
            step="0.01"
          />
        </div> */}
        <FormControl sx={{ mt: 1, width: '100%' }}>
          <TextField 
            id="currency" 
            label="Currency"
            variant='outlined'
            aria-describedby="input-currency" 
            value={formData.currency}
            onChange={(e) => setFormData({ ...formData, currency: e.target.value })}
            required
            fullWidth
          />
        </FormControl>
        {/* <div>
          <label
            htmlFor="currency"
            className="block text-sm font-medium text-gray-700"
          >
            Currency
          </label>
          <input
            type="text"
            id="currency"
            value={formData.currency}
            onChange={(e) =>
              setFormData({ ...formData, currency: e.target.value })
            }
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
            required
          />
        </div> */}
      </Stack>

      <FormControl sx={{ mt: 1, width: '100%' }}>
        <TextField 
          id="isbn" 
          label="ISBN"
          variant='outlined'
          aria-describedby="input-isbn" 
          value={formData.isbn}
          onChange={(e) => setFormData({ ...formData, isbn: e.target.value })}
          required
          fullWidth
        />
      </FormControl>

      <FormControl sx={{ mt: 1, width: '100%' }}>
        <TextField 
          id="coverImage" 
          label="Cover Image"
          variant='outlined'
          aria-describedby="input-cover-image" 
          value={formData.coverImage}
          onChange={(e) => setFormData({ ...formData, coverImage: e.target.value })}
          required
          fullWidth
        />
      </FormControl>

      <FormControl sx={{ mt: 1, width: '100%' }}>
        <TextField 
          id="description" 
          label="Description"
          variant='outlined'
          aria-describedby="input-description" 
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          required
          fullWidth
          multiline
        />
      </FormControl>
      
      <Stack direction='row' justifyContent='flex-end' gap={2} mt={2}>
        <Button
          color='error'
          variant="contained"
          sx={{ px: 4, py: 2, }}
          onClick={onCancel}
        >
          Cancel
        </Button>
        <Button
          color='primary'
          variant="contained"
          sx={{ px: 4, py: 2, }}
          type="submit"
        >
          {book ? "Update Book" : "Add Book"}
        </Button>
      </Stack>
    </form>
  );
}
