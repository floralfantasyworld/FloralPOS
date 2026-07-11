import { useMemo } from "react";
import {
  Box,
  Typography,
  Paper,
  Grid,
  Card,
  CardContent,
  Divider,
  Button,
} from "@mui/material";

import Inventory2Icon from "@mui/icons-material/Inventory2";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import PrintIcon from "@mui/icons-material/Print";

function Reports() {
  const products = JSON.parse(localStorage.getItem("products") || "[]");

  const report = useMemo(() => {
    const totalProducts = products.length;

    const totalStock = products.reduce(
      (sum, item) => sum + Number(item.stock || 0),
      0
    );

    const stockValue = products.reduce(
      (sum, item) =>
        sum +
        Number(item.stock || 0) *
          Number(item.price || 0),
      0
    );

    const lowStock = products.filter(
      (item) => Number(item.stock) <= 10
    ).length;

    const outOfStock = products.filter(
      (item) => Number(item.stock) === 0
    ).length;

    return {
      totalProducts,
      totalStock,
      stockValue,
      lowStock,
      outOfStock,
    };
  }, [products]);

  const printReport = () => {
    window.print();
  };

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
        Reports
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <Card elevation={4}>
            <CardContent>
              <Inventory2Icon
                color="primary"
                fontSize="large"
              />

              <Typography mt={2}>
                Total Products
              </Typography>

              <Typography
                variant="h4"
                fontWeight="bold"
              >
                {report.totalProducts}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card elevation={4}>
            <CardContent>
              <Inventory2Icon
                color="success"
                fontSize="large"
              />

              <Typography mt={2}>
                Total Stock
              </Typography>

              <Typography
                variant="h4"
                fontWeight="bold"
              >
                {report.totalStock}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card elevation={4}>
            <CardContent>
              <CurrencyRupeeIcon
                color="warning"
                fontSize="large"
              />

              <Typography mt={2}>
                Stock Value
              </Typography>

              <Typography
                variant="h5"
                fontWeight="bold"
              >
                ₹ {report.stockValue}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card elevation={4}>
            <CardContent>
              <WarningAmberIcon
                color="warning"
                fontSize="large"
              />

              <Typography mt={2}>
                Low Stock Products
              </Typography>

              <Typography
                variant="h4"
                fontWeight="bold"
              >
                {report.lowStock}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card elevation={4}>
            <CardContent>
              <WarningAmberIcon
                color="error"
                fontSize="large"
              />

              <Typography mt={2}>
                Out Of Stock
              </Typography>

              <Typography
                variant="h4"
                fontWeight="bold"
              >
                {report.outOfStock}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Paper
        elevation={4}
        sx={{
          mt: 5,
          p: 4,
          borderRadius: 3,
        }}
      >
        <Typography
          variant="h5"
          fontWeight="bold"
        >
          Report Summary
        </Typography>

        <Divider sx={{ my: 2 }} />

        <Typography>
          📦 Total Products : {report.totalProducts}
        </Typography>

        <Typography sx={{ mt: 1 }}>
          📦 Total Stock : {report.totalStock}
        </Typography>

        <Typography sx={{ mt: 1 }}>
          💰 Stock Value : ₹ {report.stockValue}
        </Typography>

        <Typography sx={{ mt: 1 }}>
          ⚠ Low Stock : {report.lowStock}
        </Typography>

        <Typography sx={{ mt: 1 }}>
          ❌ Out Of Stock : {report.outOfStock}
        </Typography>

        <Button
          variant="contained"
          startIcon={<PrintIcon />}
          onClick={printReport}
          sx={{
            mt: 4,
            bgcolor: "#E91E63",
            "&:hover": {
              bgcolor: "#C2185B",
            },
          }}
        >
          Print Report
        </Button>
      </Paper>
    </Box>
  );
}

export default Reports;