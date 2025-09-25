import { Box, Grid, Typography } from '@mui/material'
import { logos } from '../../dataHolder/dataHolder'

const Sponsors = () => {
  return (
     <Box component="section" sx={{ py: 4}}>
      <Typography
        variant="h5"
        align="center"
        sx={{ mb: 3, fontWeight: "bold" }}
      >
        Skopje Marathon's Sponsors
      </Typography>
      <Grid container spacing={2} justifyContent="center" alignItems="center" sx={{backgroundColor:'secondary.light', px:0, boxShadow: 4}}>
        {logos.map((logo, index) => (
          <Grid size={{ xs: 12, sm: 6, md: 3 }}
            key={index}
          >
            <Box
              component="img"
              src={logo}
              alt={`Sponsor ${index + 1}`}
              sx={{
                height: 60,
                objectFit: "contain",
                display: "block",
                mx: "auto",
              }}
            />
          </Grid>
        ))}
      </Grid>
    </Box>
  )
}

export default Sponsors