import { useNavigate } from "react-router-dom";
import { useCollection } from "../context/CollectionContext";
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Button,
} from "@mui/material";

type Props = {
  item: any;
};

export default function ProductCard({ item }: Props) {
    const navigate = useNavigate();
    const { addToWishlist } = useCollection();
  return (
    <Card
sx={{
width:300,
borderRadius:3,
boxShadow:5,
transition:"0.3s",
"&:hover":{
transform:"scale(1.03)"
}
}}
>
      <CardMedia
        component="img"
        height="200"
        image={item.image}
        alt={item.title}
      />

      <CardContent>
        <Typography variant="h6">{item.title}</Typography>

        <Typography>
          Category: {item.category}
        </Typography>

        <Typography>
          Condition: {item.condition}
        </Typography>

        <Typography>
          ₹{item.price}
        </Typography>

        <Typography>
          Seller: {item.seller}
        </Typography>

        <Typography>
          {item.location}
        </Typography>

       <Button
  variant="contained"
  fullWidth
  sx={{ mt: 2 }}
  onClick={() => navigate(`/product/${item.id}`)}
>
  View Details
</Button>
<Button
  variant="outlined"
  fullWidth
  sx={{ mt: 1 }}
  onClick={() => addToWishlist(item)}
>
  Add To Wishlist
</Button>
      </CardContent>
    </Card>
  );
}