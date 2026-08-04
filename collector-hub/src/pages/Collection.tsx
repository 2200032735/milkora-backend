import {
  Container,
  Typography,
  Grid,
  Tabs,
  Tab,
  Card,
  CardMedia,
  CardContent,
  Button,
  Box,
} from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCollection } from "../context/CollectionContext";
import { TextField, MenuItem } from "@mui/material";

export default function Collection() {
  const {
    owned,
    wishlist,
    selling,
    removeOwned,
    removeWishlist,
    removeSelling,
    moveItem,
  } = useCollection();

  const [tab, setTab] = useState(0);
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
const [category, setCategory] = useState("All");
const collectionItems =
  tab === 0
    ? owned
    : tab === 1
    ? wishlist
    : selling;

const items = collectionItems.filter((item: any) => {
  const searchMatch = item.title
    .toLowerCase()
    .includes(search.toLowerCase());

  const categoryMatch =
    category === "All" ||
    item.category === category;

  return searchMatch && categoryMatch;
});

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h3" mb={3}>
        My Collection
      </Typography>

      <Tabs
        value={tab}
        onChange={(e, value) => setTab(value)}
        sx={{ mb: 4 }}
      >
        <Tab label="Owned" />
        <Tab label="Wishlist" />
        <Tab label="Selling" />
      </Tabs>
      <Box
  sx={{
    display: "flex",
    gap: 2,
    mb: 3,
    flexDirection: { xs: "column", sm: "row" },
  }}
>
  <TextField
    fullWidth
    label="Search Collection"
    value={search}
    onChange={(e) => setSearch(e.target.value)}
  />

  <TextField
    select
    label="Category"
    value={category}
    onChange={(e) => setCategory(e.target.value)}
    sx={{ width: 220 }}
  >
    <MenuItem value="All">All</MenuItem>
    <MenuItem value="Coins">Coins</MenuItem>
    <MenuItem value="Stamps">Stamps</MenuItem>
    <MenuItem value="Minerals">Minerals</MenuItem>
  </TextField>
</Box>

      {items.length === 0 ? (
        <Box textAlign="center" mt={5}>
          <Typography variant="h5">📦</Typography>

          <Typography variant="h6">
            No Items Found
          </Typography>

          <Typography color="text.secondary">
            Add products from Marketplace
          </Typography>
        </Box>
      ) : (
        <Grid container spacing={3}>
          {items.map((item: any) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={item.id}>
              <Card
                sx={{
                  borderRadius: 3,
                  boxShadow: 4,
                }}
              >
                <CardMedia
                  component="img"
                  height="220"
                  image={item.image}
                  alt={item.title}
                />

                <CardContent>

                  <Typography variant="h6">
                    {item.title}
                  </Typography>

                  <Typography>
                    Category : {item.category}
                  </Typography>

                  <Typography>
                    ₹{item.price}
                  </Typography>
                  <Typography>
  Estimated Value: ₹{item.price + 500}
</Typography>

<Typography>
  Date Added: {new Date().toLocaleDateString()}
</Typography>

                  <Typography mb={2}>
                    {item.location}
                  </Typography>

                  <Button
                    color="error"
                    variant="contained"
                    fullWidth
                    onClick={() => {
                      if (tab === 0)
                        removeOwned(item.id);

                      if (tab === 1)
                        removeWishlist(item.id);

                      if (tab === 2)
                        removeSelling(item.id);
                    }}
                  >
                    Remove
                  </Button>

                  <Button
                    sx={{ mt: 1 }}
                    variant="outlined"
                    fullWidth
                    onClick={() => {

                      if (tab === 0)
                        moveItem(item, "owned", "wishlist");

                      if (tab === 1)
                        moveItem(item, "wishlist", "selling");

                      if (tab === 2)
                        moveItem(item, "selling", "owned");

                    }}
                  >
                    {tab === 0
                      ? "Move to Wishlist"
                      : tab === 1
                      ? "Move to Selling"
                      : "Move to Owned"}
                  </Button>
                  <Button
  sx={{ mt: 1 }}
  variant="contained"
  fullWidth
  onClick={() => navigate(`/product/${item.id}`)}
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