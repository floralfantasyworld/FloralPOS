import {
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  IconButton,
  Paper,
  Typography,
  Stack,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import DeleteIcon from "@mui/icons-material/Delete";

function BillTable({ items, setItems }) {
  const increaseQty = (index) => {
    const data = [...items];
    data[index].qty += 1;
    data[index].total = data[index].qty * data[index].price;
    setItems(data);
  };

  const decreaseQty = (index) => {
    const data = [...items];

    if (data[index].qty > 1) {
      data[index].qty -= 1;
      data[index].total = data[index].qty * data[index].price;
      setItems(data);
    }
  };

  const removeItem = (index) => {
    const data = [...items];
    data.splice(index, 1);
    setItems(data);
  };

  return (
    <Paper
      elevation={4}
      sx={{
        mt: 2,
        overflow: "hidden",
        borderRadius: 3,
      }}
    >
      <Table>
        <TableHead
          sx={{
            background: "#d81b60",
          }}
        >
          <TableRow>
            <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>
              S.No
            </TableCell>

            <TableCell sx={{ color: "#fff", fontWeight: "bold" }}>
              Product
            </TableCell>

            <TableCell
              align="center"
              sx={{ color: "#fff", fontWeight: "bold" }}
            >
              Price
            </TableCell>

            <TableCell
              align="center"
              sx={{ color: "#fff", fontWeight: "bold" }}
            >
              Qty
            </TableCell>

            <TableCell
              align="center"
              sx={{ color: "#fff", fontWeight: "bold" }}
            >
              Total
            </TableCell>

            <TableCell
              align="center"
              sx={{ color: "#fff", fontWeight: "bold" }}
            >
              Action
            </TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {items.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6}>
                <Typography align="center" py={3}>
                  No Products Added
                </Typography>
              </TableCell>
            </TableRow>
          ) : (
            items.map((item, index) => (
              <TableRow
                key={index}
                hover
              >
                <TableCell>{index + 1}</TableCell>

                <TableCell>{item.name}</TableCell>

                <TableCell align="center">
                  ₹ {item.price}
                </TableCell>

                <TableCell align="center">
                  <Stack
                    direction="row"
                    spacing={1}
                    justifyContent="center"
                    alignItems="center"
                  >
                    <IconButton
                      color="error"
                      size="small"
                      onClick={() => decreaseQty(index)}
                    >
                      <RemoveIcon />
                    </IconButton>

                    <Typography
                      fontWeight="bold"
                      width={25}
                    >
                      {item.qty}
                    </Typography>

                    <IconButton
                      color="success"
                      size="small"
                      onClick={() => increaseQty(index)}
                    >
                      <AddIcon />
                    </IconButton>
                  </Stack>
                </TableCell>

                <TableCell
                  align="center"
                  sx={{
                    fontWeight: "bold",
                    color: "green",
                  }}
                >
                  ₹ {item.total}
                </TableCell>

                <TableCell align="center">
                  <IconButton
                    color="error"
                    onClick={() => removeItem(index)}
                  >
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </Paper>
  );
}

export default BillTable;