import { useEffect, useMemo, useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Grid,
  Card,
  CardContent,
  TextField,
  Button,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TableContainer,
  IconButton,
  TablePagination,
  Chip,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import SearchIcon from "@mui/icons-material/Search";
import PersonIcon from "@mui/icons-material/Person";

function Customers() {
  const [customers, setCustomers] = useState(() => {
    const saved = localStorage.getItem("customers");
    return saved ? JSON.parse(saved) : [];
  });

  const [customer, setCustomer] = useState({
    name: "",
    mobile: "",
    address: "",
  });

  const [search, setSearch] = useState("");

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  useEffect(() => {
    localStorage.setItem(
      "customers",
      JSON.stringify(customers)
    );
  }, [customers]);

  const filteredCustomers = useMemo(() => {
    return customers.filter((c) => {
      const key = search.toLowerCase();

      return (
        c.name.toLowerCase().includes(key) ||
        c.mobile.includes(search)
      );
    });
  }, [customers, search]);

  const handleChange = (e) => {
    setCustomer({
      ...customer,
      [e.target.name]: e.target.value,
    });
  };

  const saveCustomer = () => {
    if (
      !customer.name ||
      !customer.mobile ||
      !customer.address
    ) {
      alert("Fill all fields");
      return;
    }

    const exists = customers.find(
      (c) => c.mobile === customer.mobile
    );

    if (exists) {
      alert("Mobile Number already exists");
      return;
    }

    setCustomers([
      ...customers,
      {
        id: Date.now(),
        ...customer,
      },
    ]);

    setCustomer({
      name: "",
      mobile: "",
      address: "",
    });
  };

  const deleteCustomer = (id) => {
    if (!window.confirm("Delete Customer?")) return;

    setCustomers(
      customers.filter((c) => c.id !== id)
    );
  };

  const editCustomer = (id) => {
    const item = customers.find((c) => c.id === id);

    if (!item) return;

    const name = prompt("Customer Name", item.name);
    if (name === null) return;

    const mobile = prompt("Mobile", item.mobile);
    if (mobile === null) return;

    const address = prompt("Address", item.address);
    if (address === null) return;

    setCustomers(
      customers.map((c) =>
        c.id === id
          ? {
              ...c,
              name,
              mobile,
              address,
            }
          : c
      )
    );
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
        Customer Management
      </Typography>

      <Grid container spacing={3} mb={4}>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <PersonIcon color="primary" fontSize="large" />
              <Typography>Total Customers</Typography>
              <Typography variant="h4">
                {customers.length}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Paper sx={{ p: 3, mb: 4 }}>
        <Grid container spacing={2}>
          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              label="Customer Name"
              name="name"
              value={customer.name}
              onChange={handleChange}
            />
          </Grid>

          <Grid item xs={12} md={3}>
            <TextField
              fullWidth
              label="Mobile"
              name="mobile"
              value={customer.mobile}
              onChange={handleChange}
            />
          </Grid>

          <Grid item xs={12} md={3}>
            <TextField
              fullWidth
              label="Address"
              name="address"
              value={customer.address}
              onChange={handleChange}
            />
          </Grid>

          <Grid item xs={12} md={2}>
            <Button
              fullWidth
              variant="contained"
              startIcon={<AddIcon />}
              onClick={saveCustomer}
              sx={{ height: "56px" }}
            >
              Save
            </Button>
          </Grid>
        </Grid>
      </Paper>

      <Paper sx={{ p: 2, mb: 3 }}>
        <TextField
          fullWidth
          placeholder="Search Customer..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          InputProps={{
            startAdornment: <SearchIcon />,
          }}
        />
      </Paper>

      <Paper>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>S.No</TableCell>
                <TableCell>Name</TableCell>
                <TableCell>Mobile</TableCell>
                <TableCell>Address</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Edit</TableCell>
                <TableCell>Delete</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {filteredCustomers
                .slice(
                  page * rowsPerPage,
                  page * rowsPerPage + rowsPerPage
                )
                .map((c, index) => (
                  <TableRow key={c.id}>
                    <TableCell>
                      {page * rowsPerPage + index + 1}
                    </TableCell>

                    <TableCell>{c.name}</TableCell>

                    <TableCell>{c.mobile}</TableCell>

                    <TableCell>{c.address}</TableCell>

                    <TableCell>
                      <Chip
                        label="Active"
                        color="success"
                        size="small"
                      />
                    </TableCell>

                    <TableCell>
                      <IconButton
                        color="primary"
                        onClick={() =>
                          editCustomer(c.id)
                        }
                      >
                        <EditIcon />
                      </IconButton>
                    </TableCell>

                    <TableCell>
                      <IconButton
                        color="error"
                        onClick={() =>
                          deleteCustomer(c.id)
                        }
                      >
                        <DeleteIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        </TableContainer>

        <TablePagination
          component="div"
          count={filteredCustomers.length}
          page={page}
          rowsPerPage={rowsPerPage}
          rowsPerPageOptions={[5, 10, 25]}
          onPageChange={(e, p) => setPage(p)}
          onRowsPerPageChange={(e) => {
            setRowsPerPage(parseInt(e.target.value));
            setPage(0);
          }}
        />
      </Paper>
    </Box>
  );
}

export default Customers;