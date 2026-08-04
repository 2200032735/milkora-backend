import { useState } from "react";
import { useNavigate } from "react-router-dom";
import posts from "../data/posts.json";

import {
  Container,
  Card,
  CardMedia,
  CardContent,
  Typography,
  Button,
  Grid,
  TextField,
  MenuItem,
  Box,
} from "@mui/material";

export default function Community() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [likedPosts, setLikedPosts] = useState<number[]>([]);
  const [savedPosts, setSavedPosts] = useState<number[]>([]);

  const filteredPosts = posts.filter((post) => {
    const searchMatch =
      post.caption.toLowerCase().includes(search.toLowerCase()) ||
      post.user.toLowerCase().includes(search.toLowerCase());

    const categoryMatch =
      category === "All" || post.category === category;

    return searchMatch && categoryMatch;
  });

  const handleLike = (id: number) => {
    if (likedPosts.includes(id)) {
      setLikedPosts(likedPosts.filter((postId) => postId !== id));
    } else {
      setLikedPosts([...likedPosts, id]);
    }
  };

  const handleSave = (id: number) => {
    if (savedPosts.includes(id)) {
      setSavedPosts(savedPosts.filter((postId) => postId !== id));
    } else {
      setSavedPosts([...savedPosts, id]);
    }
  };

  return (
    <Container sx={{ mt: 4, mb: 5 }}>
      <Typography variant="h3" mb={3}>
        Community Feed
      </Typography>

      {/* Search and Filter */}
      <Box
        sx={{
          display: "flex",
          gap: 2,
          mb: 4,
          flexDirection: { xs: "column", sm: "row" },
        }}
      >
        <TextField
          label="Search Posts"
          fullWidth
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <TextField
          select
          label="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          sx={{ minWidth: 200 }}
        >
          <MenuItem value="All">All</MenuItem>
          <MenuItem value="Coins">Coins</MenuItem>
          <MenuItem value="Stamps">Stamps</MenuItem>
          <MenuItem value="Minerals">Minerals</MenuItem>
        </TextField>
      </Box>

      {/* Empty Search Result */}
      {filteredPosts.length === 0 ? (
        <Typography variant="h6">
          No community posts found. Try another search.
        </Typography>
      ) : (
        <Grid container spacing={3}>
          {filteredPosts.map((post) => (
            <Grid xs={12} sm={6} md={4} key={post.id}>
              <Card>
                <CardMedia
                  component="img"
                  height="250"
                  image={post.image}
                  alt={post.caption}
                />

                <CardContent>
                  <Typography variant="h6">
                    {post.user}
                  </Typography>

                  <Typography
                    color="text.secondary"
                    sx={{ mb: 1 }}
                  >
                    {post.category}
                  </Typography>

                  <Typography sx={{ mb: 2 }}>
                    {post.caption}
                  </Typography>

                  <Typography>
                    ❤️{" "}
                    {post.likes +
                      (likedPosts.includes(post.id) ? 1 : 0)}
                  </Typography>

                  <Typography sx={{ mb: 2 }}>
                    💬 {post.comments} comments
                  </Typography>

                  <Button
                    onClick={() => handleLike(post.id)}
                  >
                    {likedPosts.includes(post.id)
                      ? "Unlike"
                      : "Like"}
                  </Button>

                  <Button
                    onClick={() => handleSave(post.id)}
                  >
                    {savedPosts.includes(post.id)
                      ? "Saved"
                      : "Save"}
                  </Button>

                  <Button
                    onClick={() =>
                      navigate(`/post/${post.id}`)
                    }
                  >
                    View Details
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
}