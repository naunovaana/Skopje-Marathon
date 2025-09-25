import { Box, Typography, Divider, Paper } from "@mui/material";
import { useEffect, useState } from "react";

type Props = {};

const Countdown = (props: Props) => {
const targetDate = new Date("2025-11-01T08:00:00").getTime();

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const diff = targetDate - now;

      if (diff <= 0) {
        clearInterval(timer);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <Paper
      elevation={3}
      sx={{
        p: 3,
        borderRadius: 3,
        textAlign: "center",
        maxWidth: 300,
        mx: "auto",
      }}
    >
      <Typography variant="h6" gutterBottom>
        Countdown to Race Day 
        <Divider sx={{ my: 1.5 }} />
      </Typography>
      <Box sx={{ display: "flex", justifyContent: "space-around" }}>
        <Box>
          <Typography variant="h4">{timeLeft.days}</Typography>
          <Typography variant="caption">Days</Typography>
        </Box>
        <Box>
          <Typography variant="h4">{timeLeft.hours}</Typography>
          <Typography variant="caption">Hours</Typography>
        </Box>
        <Box>
          <Typography variant="h4">{timeLeft.minutes}</Typography>
          <Typography variant="caption">Minutes</Typography>
        </Box>
        <Box>
          <Typography variant="h4">{timeLeft.seconds}</Typography>
          <Typography variant="caption">Seconds</Typography>
        </Box>
      </Box>
    </Paper>
  )
};

export default Countdown;
