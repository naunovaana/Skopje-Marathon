import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Typography,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

type Props = {};

const Faq = (props: Props) => {
  return (
    <Box
      component="section"
      sx={{
        p: 2,
        width: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >;
      <Typography variant="h5" sx={{ mb: 2 ,textAlign:'center'}}>
        Frequently Asked Questions
      </Typography>
      <Box>
        <Accordion defaultExpanded >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="panel1-content"
            id="panel1-header"
          >
            <Typography component="span">What is the date of the Skopje Marathon 2025?</Typography>
          </AccordionSummary>
          <AccordionDetails sx={{backgroundColor:'secondary.light'}}>
            The date of the event is November 1st, 2025.The event will take place rain or shine, so be sure to dress appropriately for the weather.
          </AccordionDetails>
        </Accordion>
        <Accordion>
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="panel2-content"
            id="panel2-header"
          >
            <Typography component="span">What is the start time of the event?</Typography>
          </AccordionSummary>
          <AccordionDetails sx={{backgroundColor:'lightgray' ,opacity:0.5}}>
            The start time of the event is 08:00 AM.The race will begin promptly at this time, so be sure to arrive early to warm up and get ready.
          </AccordionDetails>
        </Accordion>
        <Accordion>
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="panel3-content"
            id="panel3-header"
          >
            <Typography component="span">Where is the start line for the event?</Typography>
          </AccordionSummary>
          <AccordionDetails sx={{backgroundColor:'lightgray' ,opacity:0.5}}>
            The start line for the event is at the entrace of Central Park Skopje. There you will find water stations, medical support, and other amenities.
          </AccordionDetails>
        </Accordion>
      </Box>
    </Box>
  );
};

export default Faq;
