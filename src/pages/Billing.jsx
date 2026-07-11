import { useState } from "react";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Grid,
  Stack,
} from "@mui/material";

import BillTable from "../components/BillTable";
import BillSummary from "../components/BillSummary";

function Billing() {
  const [search, setSearch] = useState("");

  const [items, setItems] = useState([
    {
      name: "Hair Clip",
      price: 50,
      qty: 1,
      total: 50,
    },
    {
      name: "Bangles",
      price: 120,
      qty: 1,
      total: 120,
    },
  ]);

  const billNo = 1001;

  const date = new Date().toLocaleDateString("en-IN");

  const time = new Date().toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  });

  const addItem = () => {
    if (!search.trim()) return;

    const newItem = {
      name: search,
      price: 100,
      qty: 1,
      total: 100,
    };

    setItems([...items, newItem]);
    setSearch("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      addItem();
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#f5f5f5",
        p: 3,
      }}
    >
      <Paper
        elevation={5}
        sx={{
          maxWidth: 1200,
          mx: "auto",
          p: 4,
          borderRadius: 3,
        }}
      >
        {/* Header */}

        <Typography
          variant="h4"
          align="center"
          fontWeight="bold"
          color="#d81b60"
        >
          FLORAL FANCY WORLD
        </Typography>

        <Typography
          align="center"
          color="text.secondary"
          mb={3}
        >
          Fancy Store Billing System
        </Typography>

        <Grid
          container
          spacing={2}
          sx={{ mb: 3 }}
        >
          <Grid item xs={12} md={4}>
            <Typography fontWeight="bold">
              Bill No : {billNo}
            </Typography>
          </Grid>

          <Grid item xs={12} md={4}>
            <Typography fontWeight="bold">
              Date : {date}
            </Typography>
          </Grid>

          <Grid item xs={12} md={4}>
            <Typography
              fontWeight="bold"
              textAlign="right"
            >
              Time : {time}
            </Typography>
          </Grid>
        </Grid>

        {/* Search */}

        <Grid
          container
          spacing={2}
          sx={{ mb: 3 }}
        >
          <Grid item xs={10}>
            <TextField
              fullWidth
              label="Search Product..."
              placeholder="Enter product name..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              onKeyDown={handleKeyDown}
            />
          </Grid>

          <Grid item xs={2}>
            <Button
              fullWidth
              variant="contained"
              sx={{
                height: "56px",
                bgcolor: "#d81b60",
                "&:hover": {
                  bgcolor: "#c2185b",
                },
              }}
              onClick={addItem}
            >
              ADD
            </Button>
          </Grid>
        </Grid>

        {/* Bill Table */}

        <BillTable
          items={items}
          setItems={setItems}
        />

        {/* Summary */}

        <Box mt={3}>
          <BillSummary items={items} />
        </Box>

        {/* Payment Buttons */}

        <Stack
          direction={{
            xs: "column",
            sm: "row",
          }}
          spacing={2}
          justifyContent="center"
          sx={{ mt: 4 }}
        >
          <Button
            variant="contained"
            color="success"
            size="large"
          >
            CASH
          </Button>

          <Button
            variant="contained"
            color="primary"
            size="large"
          >
            UPI
          </Button>

          <Button
            variant="contained"
            color="warning"
            size="large"
          >
            CARD
          </Button>

          <Button
            variant="contained"
            color="secondary"
            size="large"
            onClick={handlePrint}
          >
            PRINT
          </Button>
        </Stack>
      </Paper>
    </Box>
  );
}

export default Billing;