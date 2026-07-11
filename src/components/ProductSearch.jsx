import { useState, useMemo } from "react";
import {
  Paper,
  TextField,
  List,
  ListItemButton,
  ListItemText,
  Typography,
  InputAdornment,
  Chip,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

function ProductSearch({ products, items, setItems }) {
  const [search, setSearch] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);

  const filteredProducts = useMemo(() => {
    if (!search.trim()) return [];

    return products.filter((product) =>
      product.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [search, products]);

  const addProduct = (product) => {
    const exist = items.find((item) => item.name === product.name);

    if (exist) {
      const updated = items.map((item) =>
        item.name === product.name
          ? {
              ...item,
              qty: item.qty + 1,
              total: (item.qty + 1) * Number(item.price),
            }
          : item
      );

      setItems(updated);
    } else {
      setItems([
        ...items,
        {
          name: product.name,
          price: Number(product.price),
          qty: 1,
          total: Number(product.price),
        },
      ]);
    }

    setSearch("");
    setSelectedIndex(0);
  };

  const handleKeyDown = (e) => {
    if (!filteredProducts.length) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) =>
        prev === filteredProducts.length - 1 ? 0 : prev + 1
      );
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) =>
        prev === 0 ? filteredProducts.length - 1 : prev - 1
      );
    }

    if (e.key === "Enter") {
      e.preventDefault();
      addProduct(filteredProducts[selectedIndex]);
    }

    if (e.key === "Escape") {
      setSearch("");
    }
  };

  return (
    <Paper
      elevation={4}
      sx={{
        p: 3,
        mb: 3,
        borderRadius: 3,
      }}
    >
      <Typography
        variant="h6"
        fontWeight="bold"
        color="#E91E63"
        mb={2}
      >
        Product Search
      </Typography>

      <TextField
        fullWidth
        autoFocus
        placeholder="Search Product..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setSelectedIndex(0);
        }}
        onKeyDown={handleKeyDown}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon color="primary" />
            </InputAdornment>
          ),
        }}
      />

      {search !== "" && (
        <Paper
          elevation={2}
          sx={{
            mt: 2,
            maxHeight: 320,
            overflowY: "auto",
          }}
        >
          <List>
            {filteredProducts.length === 0 ? (
              <Typography
                align="center"
                sx={{
                  py: 3,
                }}
              >
                Product Not Found
              </Typography>
            ) : (
              filteredProducts.map((product, index) => (
                <ListItemButton
                  key={product.id}
                  selected={selectedIndex === index}
                  onClick={() => addProduct(product)}
                >
                  <ListItemText
                    primary={product.name}
                    secondary={`₹ ${product.price}`}
                  />

                  <Chip
                    label="ADD"
                    color="primary"
                    size="small"
                  />
                </ListItemButton>
              ))
            )}
          </List>
        </Paper>
      )}
    </Paper>
  );
}

export default ProductSearch;