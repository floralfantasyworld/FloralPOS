import { useState } from "react";
import {
  Paper,
  Typography,
  Divider,
  Button,
  Stack,
  TextField,
  Grid,
} from "@mui/material";

function BillSummary({ items }) {
  const [discount, setDiscount] = useState(0);
  const [received, setReceived] = useState("");

  const subTotal = items.reduce((sum, item) => sum + item.total, 0);

  const grandTotal = Math.max(subTotal - Number(discount || 0), 0);

  const balance =
    Number(received || 0) > 0
      ? Number(received) - grandTotal
      : 0;

  const clearBill = () => {
    window.location.reload();
  };

  const printBill = () => {
    window.print();
  };

  return (
    <Paper
      elevation={4}
      sx={{
        mt: 3,
        p: 3,
        borderRadius: 3,
      }}
    >
      <Typography
        variant="h5"
        fontWeight="bold"
        color="#E91E63"
      >
        Bill Summary
      </Typography>

      <Divider sx={{ my: 2 }} />

      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Typography fontWeight="bold">
            Total Items : {items.length}
          </Typography>

          <Typography sx={{ mt: 1 }}>
            Sub Total : ₹ {subTotal}
          </Typography>

          <TextField
            fullWidth
            type="number"
            label="Discount"
            sx={{ mt: 2 }}
            value={discount}
            onChange={(e) => setDiscount(e.target.value)}
          />

          <Typography
            variant="h5"
            sx={{
              mt: 3,
              color: "green",
              fontWeight: "bold",
            }}
          >
            Grand Total : ₹ {grandTotal}
          </Typography>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <TextField
            fullWidth
            type="number"
            label="Cash Received"
            value={received}
            onChange={(e) => setReceived(e.target.value)}
          />

          <Typography
            variant="h6"
            sx={{
              mt: 3,
              color: balance < 0 ? "red" : "blue",
              fontWeight: "bold",
            }}
          >
            Balance : ₹ {balance}
          </Typography>
        </Grid>
      </Grid>

      <Divider sx={{ my: 3 }} />

      <Stack
        direction={{
          xs: "column",
          sm: "row",
        }}
        spacing={2}
      >
        <Button
          fullWidth
          variant="contained"
          color="success"
        >
          CASH
        </Button>

        <Button
          fullWidth
          variant="contained"
          color="primary"
        >
          UPI
        </Button>

        <Button
          fullWidth
          variant="contained"
          color="warning"
        >
          CARD
        </Button>

        <Button
          fullWidth
          variant="contained"
          color="secondary"
          onClick={printBill}
        >
          PRINT
        </Button>

        <Button
          fullWidth
          variant="outlined"
          color="error"
          onClick={clearBill}
        >
          CLEAR
        </Button>
      </Stack>
    </Paper>
  );
}

export default BillSummary;