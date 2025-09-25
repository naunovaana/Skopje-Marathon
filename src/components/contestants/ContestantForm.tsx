import React, { useState } from "react";
import { categories } from "../../dataHolder/dataHolder";
import {
  Box,
  Button,
  Grid,
  MenuItem,
  TextField,
  Typography,
} from "@mui/material";

type ContestantFormProps = {
  onClose?: () => void;
  onSubmit: (data: any) => void;
};

const ContestantForm = ({ onClose, onSubmit }: ContestantFormProps) => {
  const [formData, setFormData] = useState({
    fname: "",
    lname: "",
    email: "",
    team: "",
    country: "",
    gender: "",
    dob: "",
    phone: "",
    category: "",
  });

  const [errors, setErrors] = useState({
    email: false,
    dob: false,
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = () => {
    let newErrors = { email: false, dob: false };

    if (!formData.email) {
      newErrors.email = true;
    }

    if (formData.dob) {
      const birthDate = new Date(formData.dob);
      const today = new Date();
      let age = today.getFullYear() - birthDate.getFullYear();
      const m = today.getMonth() - birthDate.getMonth();
      if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
        age = age - 1;
      }
      if (age < 16) {
        newErrors.dob = true;
      }
    } else {
      newErrors.dob = true;
    }

    setErrors(newErrors);

    if (!newErrors.email && !newErrors.dob) {
      onSubmit(formData);
      if (onClose) onClose();
    }
  };

  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="h6" gutterBottom>
        Contestant
      </Typography>

      <Grid container spacing={2}>
        <Grid size={{xs:12, sm:6}}>
          <TextField
            label="First Name"
            name="fname"
            value={formData.fname}
            onChange={handleChange}
            fullWidth
            required
          />
        </Grid>
        <Grid size={{xs:12, sm:6}}>
          <TextField
            label="Last Name"
            name="lname"
            value={formData.lname}
            onChange={handleChange}
            fullWidth
            required
          />
        </Grid>
        <Grid size={{xs:12, sm:6}}>
          <TextField
            label="Email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            error={errors.email}
            helperText={errors.email ? "Email is required" : ""}
            fullWidth
            required
          />
        </Grid>
        <Grid size={{xs:12, sm:6}}>
          <TextField
            label="Team"
            name="team"
            value={formData.team}
            onChange={handleChange}
            fullWidth
          />
        </Grid>
        <Grid size={{xs:12, sm:6}}>
          <TextField
            select
            label="Country"
            name="country"
            value={formData.country}
            onChange={handleChange}
            fullWidth
            required
          >
            <MenuItem value="Macedonia">Macedonia</MenuItem>
            <MenuItem value="Bulgaria">Bulgaria</MenuItem>
            <MenuItem value="Serbia">Serbia</MenuItem>
            <MenuItem value="Greece">Greece</MenuItem>
          </TextField>
        </Grid>
        <Grid size={{xs:12, sm:6}}>
          <TextField
            select
            label="Gender"
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            fullWidth
            required
          >
            <MenuItem value="Male">Male</MenuItem>
            <MenuItem value="Female">Female</MenuItem>
          </TextField>
        </Grid>
        <Grid size={{xs:12, sm:6}}>
          <TextField
            label="Date of Birth"
            name="dob"
            type="date"
            value={formData.dob}
            onChange={handleChange}
            InputLabelProps={{ shrink: true }}
            error={errors.dob}
            helperText={errors.dob ? "Must be at least 16 years old" : ""}
            fullWidth
            required
          />
        </Grid>
        <Grid size={{xs:12, sm:6}}>
          <TextField
            label="Phone Number"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            fullWidth
          />
        </Grid>
        <Grid size={{xs:12}}>
          <TextField
            select
            label="Category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            fullWidth
            required
          >
            {categories.map((cat) => (
              <MenuItem key={cat.distance} value={`${cat.distance} / ${cat.price} ден.`}>
                {cat.distance} / {cat.price} den.
              </MenuItem>
            ))}
          </TextField>
        </Grid>
      </Grid>

      <Box sx={{ mt: 3 }}>
        <Button
          variant="contained"
          color="primary"
          onClick={handleSubmit}
          fullWidth
          sx={{ py: 1.5 }}
        >
          Submit
        </Button>
      </Box>
    </Box>
  );
};

export default ContestantForm;
