import { Box, Container, Grid, Stack } from "@mui/material";
import InfoSection from "./program/InfoSection";
import InfoCards from "./program/InfoCards";
import Sponsors from "./sponsors/Sponsors";

type Props = {};

const Program = (props: Props) => {
  return (
    <Box id="program" component="section" sx={{ py: 2 }}>
      <Sponsors />
      <Container maxWidth="lg">
        <Grid container spacing={2} sx={{ mb: 2 }}>
          <Grid size={{ xs: 12, md: 6 }}>
            <InfoSection />
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <InfoCards />
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Program;
