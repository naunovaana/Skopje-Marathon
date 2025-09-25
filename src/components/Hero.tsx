import {
  Box,
  Container,
  Grid,
} from "@mui/material";
import TextBox from "./hero/TextBox";
import LinkImg from "./hero/LinkImg";
import Countdown from "./hero/Countdown";
import Slideshow from "./hero/Slideshow";

type Props = {};

const Hero = (props: Props) => {
  return (
    <Box component="section" sx={{ p: 2 }}>
      <Container maxWidth="lg">
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Grid container spacing={2} sx={{ minHeight: "350px" }}>
              <Grid size={12}>
                <TextBox />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <LinkImg />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <Countdown />
              </Grid>
            </Grid>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Slideshow />
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Hero;
