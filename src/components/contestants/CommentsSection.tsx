import React, { useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  Rating,
  Paper,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";

type Comment = {
  text: string;
  rating: number;
};

const CommentsSection = () => {
  const [comments, setComments] = useState<Comment[]>([]);
  const [text, setText] = useState("");
  const [rating, setRating] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text || !rating) return;

    setComments([...comments, { text, rating }]);
    setText("");
    setRating(0);
  };

  return (
    <Box sx={{ mt: 4 }}>
      <Typography variant="h5" gutterBottom>
        Comments and Ratings
      </Typography>

      <Paper sx={{ p: 2, mb: 3 ,bgcolor: "background.paper"}} >
        <form onSubmit={handleSubmit}>
          <TextField
            label="Write your comment here..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            fullWidth
            multiline
            rows={2}
            sx={{ mb: 2 }}
          />

          <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
            <Typography sx={{ mr: 2 }}>Rating:</Typography>
            <Rating
              name="rating"
              value={rating}
              onChange={(_, newValue) => setRating(newValue)}
            />
          </Box>

          <Button type="submit" variant="contained">
            Add Comment
          </Button>
        </form>
        <List>
        {comments.map((c, index) => (
          <ListItem key={index} sx={{ borderBottom: "1px solid #ddd", bgcolor: "background.paper" }}>
            <ListItemText
              primary={c.text}
              secondary={<Rating value={c.rating} readOnly />}
            />
          </ListItem>
        ))}
      </List>
      </Paper>    
    </Box>
  );
};

export default CommentsSection;
