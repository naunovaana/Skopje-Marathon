import {
  Box,
  Card,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";
import { Link } from "react-router-dom";
import { cardDetails } from "../../dataHolder/dataHolder";

type Props = {};

const InfoCards = (props: Props) => {
  return (
    <Box
      component={"div"}
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "1fr" },
        gap: 2,
      }}
    >
      {cardDetails.map(({ title, description }, index) => (
        <Link
          key={index}
          to="/contestants"
          style={{ textDecoration: "none", color: "inherit" }}
        >
          <Card
            key={index}
            sx={{
              p: 2,
              borderRadius: 3,
              display: "flex",
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 1,
              bgcolor: "background.paper",
              "&:hover": {
                boxShadow: 6,
                bgcolor: "secondary.light",
                cursor: "pointer",
              },
            }}
          >
            <Stack direction={"column"}>
              <Typography variant="h6">{title}</Typography>
              <Typography variant="body2">{description}</Typography>
            </Stack>
            <IconButton>
              <LogoutRoundedIcon />
            </IconButton>
          </Card>
        </Link>
      ))}
    </Box>
  );
};

export default InfoCards;
