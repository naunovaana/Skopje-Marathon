import { Box, Card, IconButton } from "@mui/material";
import React from "react";
import LinkIcon from "@mui/icons-material/Link";

type Props = {};

const LinkImg = (props: Props) => {
  return (
    <Card sx={{ minHeight: "170px", borderRadius: 3, overflow: "hidden" }}>
      <Box
        sx={{
          width: "100%",
          height: "100%",
          minHeight: "170px",
          backgroundImage: "url('/linkPic.avif')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <IconButton
          component="a"
          href="https://example.com"
          target="_blank"
          sx={{
            width: 50,
            height: 50,
            borderRadius: "50%",
            backgroundColor: "white",
          }}
        >
          <LinkIcon />
        </IconButton>
      </Box>
    </Card>
  );
};

export default LinkImg;
