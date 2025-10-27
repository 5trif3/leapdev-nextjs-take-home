
import { Book } from "@/types/book";
import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import CardMedia from "@mui/material/CardMedia";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import Rating from "@mui/material/Rating";

interface BookCardProps {
  book: Book;
  onEdit: (book: Book) => void;
  onDelete: (id: number) => void;
}

export default function BookCard({ book, onEdit, onDelete }: BookCardProps) {
  return (
    <Grid size={4} position='relative' width='100%'>
      <Card elevation={5} raised sx={{ overflow: 'hidden', borderRadius: 2 }}>
        <CardMedia
          sx={{ height: '300px' }}
          image={book.coverImage}
          title={`Cover of ${book.title}`}
        />
        <CardContent sx={{ p: 4 }}>
          <Typography variant="h3" fontWeight='bold' mb={1}>{book.title}</Typography>
          <Stack direction='row' alignItems='center' mb={2}>
            <Rating value={book.rating} precision={0.1} readOnly />
            <Typography variant="h6" fontWeight='bold'>{book.rating}</Typography>
          </Stack>
          <Typography variant="body1" color='textPrimary'>{book.author}</Typography>
          <Typography variant="body1" color='success' mb={2}>{book.currency} {book.price.toFixed(2)}</Typography>
          {/* <Typography variant="body1" color='textPrimary' mb={4}>{book.currency} {book.price.toFixed(2)}</Typography> */}
          <Typography variant="body2" color='textPrimary'>{book.description}</Typography>
        </CardContent>
        <CardActions>
          <Stack direction='row' mt={4} gap={2}>
            <Button
              color='primary'
              variant="contained"
              sx={{ px: 4, py: 2, }}
              onClick={() => onEdit(book)}
            >
              Edit
            </Button>
            <Button
              color='error'
              variant="contained"
              sx={{ px: 4, py: 2, }}
              onClick={() => onDelete(book.id)}
            >
              Delete
            </Button>
          </Stack>
        </CardActions>
    </Card>
    </Grid>
  );
}
