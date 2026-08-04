import { useState, useEffect } from "react";
import products from "../data/marketplace.json";
import ProductCard from "../components/ProductCard";

import {
  Container,
  Typography,
  Grid,
  TextField,
  MenuItem,
  Box,
} from "@mui/material";

export default function Marketplace() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("");
  const [loading, setLoading] = useState(true);
  useEffect(() => {
  setTimeout(() => {
    setLoading(false);
  }, 1000);
}, []);

const filtered = [...products]
  .filter((item) => {
    const titleMatch = item.title
      .toLowerCase()
      .includes(search.toLowerCase());
      

    const categoryMatch =
      category === "All" || item.category === category;

    return titleMatch && categoryMatch;
  })
  .sort((a, b) => {
    if (sort === "low") return a.price - b.price;
    if (sort === "high") return b.price - a.price;
    return 0;
  });
  if (loading) {
  return (
    <Container sx={{ mt: 5 }}>
      <Typography variant="h5">
        Loading...
      </Typography>
    </Container>
  );
}

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h3" mb={3}>
        Marketplace
      </Typography>

      <Box sx={{ display: "flex", gap: 2, mb: 4 }}>

  {/* Search */}
  <TextField
    label="Search"
    fullWidth
    value={search}
    onChange={(e) => setSearch(e.target.value)}
  />

  {/* Category */}
  <TextField
    select
    label="Category"
    value={category}
    onChange={(e) => setCategory(e.target.value)}
    sx={{ width: 200 }}
  >
    <MenuItem value="All">All</MenuItem>
    <MenuItem value="Coins">Coins</MenuItem>
    <MenuItem value="Stamps">Stamps</MenuItem>
    <MenuItem value="Minerals">Minerals</MenuItem>
  </TextField>

  {/* THIS IS NEW */}
  <TextField
    select
    label="Sort"
    value={sort}
    onChange={(e) => setSort(e.target.value)}
    sx={{ width: 200 }}
  >
    <MenuItem value="">None</MenuItem>
    <MenuItem value="low">Price Low to High</MenuItem>
    <MenuItem value="high">Price High to Low</MenuItem>
  </TextField>

</Box>

      <Grid container spacing={3}>
        {filtered.map((item) => (
          <Grid xs={12} sm={6} md={4} lg={3} key={item.id}>
            <ProductCard item={item} />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}