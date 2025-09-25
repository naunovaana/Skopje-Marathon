import { Box, Container, IconButton, Link, Stack, Typography } from "@mui/material";

type Props = {};

const Footer = (props: Props) => {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: "primary.main",
        pt: 4,
        mt: "30px",
      }}
    >
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={4}
          justifyContent="space-between"
          alignItems="start"
          maxWidth="1200px"
          margin="0 auto"
          color={"primary.contrastText"}
        >
          <Stack direction="column" spacing={2} alignItems="center" justifyContent={"center"}>
            <IconButton
              edge="start"
              color="inherit"
              aria-label="logo"
              sx={{ bgcolor: "white", borderRadius: 2 }}
            >
              <img
                src="/navbar.png"
                alt="Skopje Marathon Logo"
                style={{ width: 100, height: 40 }}
              />
            </IconButton>
            <Typography variant="h6">Skopje Marathon, 2025</Typography>
            <Box sx={{ display: "flex", gap: 3 ,flexDirection:'row', justifyContent:'center', alignItems:'center'}}>
              <IconButton edge="start" color="inherit" aria-label="logo" sx={{bgcolor:'background.paper', borderRadius:50}}>
                <img
                  src="/facebook.png"
                  alt="facebook"
                  style={{ width: 25, height: 25 }}
                />
              </IconButton>
              <IconButton edge="start" color="inherit" aria-label="logo" sx={{bgcolor:'background.paper', borderRadius:50}}>
                <img
                  src="/twitter.png"
                  alt="twitter"
                  style={{ width: 25, height: 25 }}
                />
              </IconButton>
              <IconButton edge="start" color="inherit" aria-label="logo" sx={{bgcolor:'background.paper', borderRadius:50}}>
                <img
                  src="/instagram.png"
                  alt="instagram"
                  style={{ width: 25, height: 25 }}
                />
              </IconButton>
            </Box>
          </Stack>
          <Stack direction="column" spacing={2}>
            <Typography variant="h6">Links</Typography>
            <Link href="#" color="inherit">
              Race Series
            </Link>
            <Link href="#" color="inherit">
              Run For Charity
            </Link>
            <Link href="#" color="inherit">
              News
            </Link>
            <Link href="#" color="inherit">
              Sustainability
            </Link>
            <Link href="#" color="inherit">
              Privacy Policy
            </Link>
          </Stack>
          <Stack direction="column" spacing={2}>
            <Typography variant="h6">Contact</Typography>
            <Link href="#" color="inherit">
              office@skopjemarathon.mk
            </Link>
            <Link href="#" color="inherit">
              Skopje, Skopje, North Macedonia, City Park.
            </Link>
          </Stack>
        </Stack>
        </Container>
        <Typography
          variant="body2"
          sx={{ backgroundColor: "white", mt: 5, py: 1 }}
          align="center"
        >
          &copy; 2025 Skopje Marathon
        </Typography>
      
    </Box>
  );
};

export default Footer;
