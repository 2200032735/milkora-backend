import { useParams, useNavigate } from "react-router-dom";
import posts from "../data/posts.json";

import {
  Container,
  Card,
  CardMedia,
  CardContent,
  Typography,
  Button,
} from "@mui/material";

export default function PostDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const post = posts.find(
    (item) => item.id === Number(id)
  );

  if (!post) {
    return (
      <Container sx={{ mt: 5 }}>
        <Typography variant="h5">
          Post not found
        </Typography>
      </Container>
    );
  }

  return (
    <Container sx={{ mt: 4, mb: 5 }}>
      <Card sx={{ maxWidth: 700, margin: "auto" }}>
        <CardMedia
          component="img"
          height="400"
          image={post.image}
          alt={post.caption}
        />

        <CardContent>
          <Typography variant="h5">
            {post.user}
          </Typography>

          <Typography
            color="text.secondary"
            sx={{ mt: 1 }}
          >
            Category: {post.category}
          </Typography>

          <Typography sx={{ mt: 2 }}>
            {post.caption}
          </Typography>

          <Typography sx={{ mt: 2 }}>
            ❤️ {post.likes} Likes
          </Typography>

          <Typography>
            💬 {post.comments} Comments
          </Typography>

          <Button
            variant="contained"
            sx={{ mt: 3 }}
            onClick={() => navigate("/community")}
          >
            Back to Community
          </Button>
        </CardContent>
      </Card>
    </Container>
  );
}