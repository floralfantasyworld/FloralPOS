import { useEffect, useMemo, useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Paper,
  Grid,
  Card,
  CardContent,
  InputAdornment,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import Inventory2Icon from "@mui/icons-material/Inventory2";
import CategoryIcon from "@mui/icons-material/Category";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";

import ProductForm from "../components/ProductForm";
import ProductTable from "../components/ProductTable";

function Products() {
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem("products");
    return saved ? JSON.parse(saved) : [];
  });

  const [search, setSearch] = useState("");

  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  const filteredProducts = useMemo(() => {
    return products.filter((item) => {
      const keyword = search.toLowerCase();

      return (
        item.name.toLowerCase().includes(keyword) ||
        item.category.toLowerCase().includes(keyword)
      );
    });
  }, [products, search]);

  const totalProducts = products.length;

  const totalStock = products.reduce(
    (sum, item) => sum + Number(item.stock || 0),
    0
  );

  const stockValue = products.reduce(
    (sum, item) =>
      sum + Number(item.stock || 0) * Number(item.price || 0),
    0
  );

  const totalCategories = new Set(
    products.map((item) => item.category)
  ).size;

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#FFF8FB",
        p: 4,
      }}
    >
      <Typography
        variant="h4"
        align="center"
        fontWeight="bold"
        color="#E91E63"
        mb={4}
      >
        Floral Fancy World - Product Management
      </Typography>

      <Grid container spacing={3} mb={4}>
        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Inventory2Icon color="primary" />

              <Typography variant="h6">
                Total Products
              </Typography>

              <Typography variant="h4" fontWeight="bold">
                {totalProducts}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <CategoryIcon color="secondary" />

              <Typography variant="h6">
                Categories
              </Typography>

              <Typography variant="h4" fontWeight="bold">
                {totalCategories}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Inventory2Icon color="success" />

              <Typography variant="h6">
                Total Stock
              </Typography>

              <Typography variant="h4" fontWeight="bold">
                {totalStock}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <CurrencyRupeeIcon color="warning" />

              <Typography variant="h6">
                Stock Value
              </Typography>

              <Typography variant="h5" fontWeight="bold">
                ₹ {stockValue}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <ProductForm
        products={products}
        setProducts={setProducts}
      />

      <Paper
        elevation={4}
        sx={{
          p: 3,
          my: 4,
          borderRadius: 3,
        }}
      >
        <TextField
          fullWidth
          placeholder="Search by Product Name or Category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon color="primary" />
              </InputAdornment>
            ),
          }}
        />
      </Paper>

      <ProductTable
        products={filteredProducts}
        setProducts={setProducts}
      />
    </Box>
  );
}

export default Products;