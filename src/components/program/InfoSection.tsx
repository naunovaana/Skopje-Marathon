import { Box, Card, Stack, Typography } from "@mui/material";

type Props = {};

const InfoSection = (props: Props) => {
  return (
    <Card sx={{ height: "auto", borderRadius: 3, overflow: "hidden" }}>
      <Box
        sx={{
          width: "100%",
          height: "100%",
          minHeight: "280px",
          backgroundImage: "url('/program.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          alignItems: "center",
          padding:2,
          justifyContent: "center",
        }}
      >
        <Stack direction={"column"} spacing={2} sx={{color:'white'}}>
          <Typography variant="h5">Skopje Marathon 2025 Program</Typography>
          <Typography variant="body1">
            Welcome to our program, we would be very happy if u joined us on
            this journey and register now!
          </Typography>
        </Stack>
      </Box>
    </Card>
  );
};

export default InfoSection;
