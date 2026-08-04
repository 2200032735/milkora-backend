import { useParams } from "react-router-dom";
import products from "../data/marketplace.json";
import { useCollection } from "../context/CollectionContext";

import {
  Container,
  Card,
  CardMedia,
  CardContent,
  Typography,
  Button,
} from "@mui/material";

export default function ProductDetails() {
    const { addToCollection } = useCollection();
  const { id } = useParams();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return (
      <Container sx={{ mt: 4 }}>
        <Typography>Product Not Found</Typography>
      </Container>
    );
  }

  return (
    <Container sx={{ mt: 4 }}>

      <Card>

        <CardMedia
          component="img"
          height="400"
          image={product.image}
          alt={product.title}
        />

        <CardContent>

          <Typography variant="h4">
            {product.title}
          </Typography>

          <Typography sx={{ mt: 2 }}>
            Category: {product.category}
          </Typography>

          <Typography>
            Condition: {product.condition}
          </Typography>

          <Typography>
            Price: ₹{product.price}
          </Typography>

          <Typography>
            Seller: {product.seller}
          </Typography>

          <Typography>
            Location: {product.location}
          </Typography>
<Button
  variant="contained"
  sx={{ mt: 3 }}
  onClick={() => addToCollection(product)}
>
  Add To Collection
</Button>

        </CardContent>

      </Card>

    </Container>
  );
}