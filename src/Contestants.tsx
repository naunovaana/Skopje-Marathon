import {
  Box,
  Button,
  Container,
  Dialog,
  DialogContent,
  DialogTitle,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import React, { useState } from "react";
import ContestantForm from "./components/contestants/ContestantForm";
import CommentsSection from "./components/contestants/CommentsSection";

type Props = {};

const Contestants = (props: Props) => {
  const [open, setOpen] = useState(false);
  const [contestants, setContestants] = useState<any[]>([]);
  const [search, setSearch] = useState("");

  const handlePayment = (id: number) => {
    const success = Math.random() > 0.5;
    setContestants((prev) =>
      prev.map((c) =>
        c.number === id
          ? success
            ? {
                ...c,
                status: "paid",
                startNumber: Math.floor(1000 + Math.random() * 9000),
              }
            : c
          : c
      )
    );
    if (!success) alert("Payment failed ❌");
  };

  const handleSubmit = (newContestant: any) => {
    setContestants((prev) => [
      ...prev,
      {
        number: Math.floor(10000 + Math.random() * 90000),
        ...newContestant,
        status: "unpaid",
      },
    ]);
    setOpen(false);
  };

  const filteredContestants = contestants.filter(
    (c) =>
      c.fname?.toLowerCase().includes(search.toLowerCase()) ||
      c.lname?.toLowerCase().includes(search.toLowerCase()) ||
      c.email?.toLowerCase().includes(search.toLowerCase()) ||
      c.number.toString().includes(search)
  );

  return (
    <Box sx={{ p: 4 }}>
      <Container maxWidth="lg">
        <Typography variant="h4" gutterBottom>
          Contestants
        </Typography>

        <Box
          sx={{
            display: "flex",
            gap: 2,
            mb: 2,
            flexDirection: { xs: "column", sm: "row" },
            alignItems: { xs: "stretch", sm: "center" },
          }}
        >
          <Button
            variant="contained"
            color="primary"
            onClick={() => setOpen(true)}
            sx={{
              width: "100%",
              maxWidth: 200,
              alignSelf: { xs: "stretch", sm: "auto" },
            }}
          >
            Add Contestant
          </Button>
          <TextField
            label="Search"
            variant="outlined"
            size="small"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            InputProps={{
              endAdornment: (
                <Box sx={{ display: "flex", alignItems: "center", pl: 1 }}>
                  <span role="img" aria-label="search">
                    🔍
                  </span>
                </Box>
              ),
            }}
            sx={{
              width: "100%",
              maxWidth: 300,
            }}
          />
        </Box>

        <TableContainer component={Paper}>
          <Table sx={{ border: "1px solid", borderColor: "grey.300" }}>
            <TableHead>
              <TableRow sx={{ bgcolor: "primary.light" }}>
                <TableCell sx={{ fontWeight: "bold", color: "white" }}>
                  Number
                </TableCell>
                <TableCell sx={{ fontWeight: "bold", color: "white" }}>
                  First Name
                </TableCell>
                <TableCell sx={{ fontWeight: "bold", color: "white" }}>
                  Last Name
                </TableCell>
                <TableCell sx={{ fontWeight: "bold", color: "white" }}>
                  Gender
                </TableCell>
                <TableCell sx={{ fontWeight: "bold", color: "white" }}>
                  Team
                </TableCell>
                <TableCell sx={{ fontWeight: "bold", color: "white" }}>
                  Country
                </TableCell>
                <TableCell sx={{ fontWeight: "bold", color: "white" }}>
                  Category
                </TableCell>
                <TableCell sx={{ fontWeight: "bold", color: "white" }}>
                  Status
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredContestants.map((c) => (
                <TableRow key={c.number}>
                  <TableCell
                    sx={{ border: "1px solid", borderColor: "grey.300" }}
                  >
                    {c.number}
                  </TableCell>
                  <TableCell
                    sx={{ border: "1px solid", borderColor: "grey.300" }}
                  >
                    {c.fname}
                  </TableCell>
                  <TableCell
                    sx={{ border: "1px solid", borderColor: "grey.300" }}
                  >
                    {c.lname}
                  </TableCell>
                  <TableCell
                    sx={{ border: "1px solid", borderColor: "grey.300" }}
                  >
                    {c.gender}
                  </TableCell>
                  <TableCell
                    sx={{ border: "1px solid", borderColor: "grey.300" }}
                  >
                    {c.team}
                  </TableCell>
                  <TableCell
                    sx={{ border: "1px solid", borderColor: "grey.300" }}
                  >
                    {c.country}
                  </TableCell>
                  <TableCell
                    sx={{ border: "1px solid", borderColor: "grey.300" }}
                  >
                    {c.category}
                  </TableCell>
                  <TableCell
                    sx={{ border: "1px solid", borderColor: "grey.300" }}
                  >
                    {c.status === "paid" ? (
                      <Typography color="green">
                        Paid (Start No: {c.startNumber})
                      </Typography>
                    ) : (
                      <Button
                        variant="contained"
                        color="secondary"
                        onClick={() => handlePayment(c.number)}
                      >
                        Pay
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
        <CommentsSection />

        <Dialog
          open={open}
          onClose={() => setOpen(false)}
          maxWidth="sm"
          fullWidth
        >
          <DialogTitle>Add Contestant</DialogTitle>
          <DialogContent>
            <ContestantForm
              onClose={() => setOpen(false)}
              onSubmit={handleSubmit}
            />
          </DialogContent>
        </Dialog>
      </Container>
    </Box>
  );
};

export default Contestants;
