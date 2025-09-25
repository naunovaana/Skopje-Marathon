import { Box, Button, Stack, Typography } from "@mui/material";


type Props = {};

const TextBox = (props: Props) => {
  return (
    <Box
      sx={{
        backgroundColor: "background.paper",
        borderRadius: 3,
        boxShadow: 3,
        px: "30px",
        py: "20px",
      }}
    >
      <Stack
        direction="column"
        justifyContent="center"
        alignItems="start"
        spacing={2}
      >
        <Typography variant="h5">Skopje Marathon 2025</Typography>
        <Typography variant="body2">
          Join us for an unforgettable race through the streets of Skopje!
        </Typography>
        <Button variant="contained" color="primary" sx={{bgcolor:'primary.main'}}>
          Register Now
        </Button>
      </Stack>
    </Box>
  );
};

export default TextBox;
