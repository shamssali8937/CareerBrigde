import { useState } from "react";
import Navbar from "../components/Navbar";
import { Typography } from "@mui/material";
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import CardActionArea from '@mui/material/CardActionArea';
import CardActions from '@mui/material/CardActions';
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";


function HomePage() {

     const [expanded, setExpanded] = useState(false);

      const handleChange = (event, isExpanded) => {
        setExpanded(isExpanded ? "panel1" : false);
      };

    return(
           <>
           {/* <Navbar/> */}
            <div className="p-4 min-h-dvh bg-[#faf4ff]">
             <div className="m-6 p-4 flex">
               <div className="p-3 box-border shadow-lg rounded-2xl w-[20%] bg-white">
               <Typography variant="h5" className="text-center !mb-4" >Profile</Typography>
                <div>
               <Card sx={{ maxWidth: 345 }}>
                 <CardActionArea>
                   <CardMedia
                     component="img"
                     height="140"
                     image="/iconbridge.jpg"
                     alt="green iguana"
                   />
                   <CardContent>
                     <Typography gutterBottom variant="h5" component="div">
                       Experience
                     </Typography>
                     <Typography gutterBottom variant="h6" component="div">
                       Manager
                     </Typography>
                     <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                       2022-2025
                       Manager at shamspvtltd.
                    </Typography>
                   </CardContent>
                 </CardActionArea>
                 <CardActions>
                   <Button size="small" color="primary">
                     Edit
                   </Button>
                 </CardActions>
               </Card>
                </div>
               </div>
           
               <div className="mx-4 p-2 rounded-2xl shadow-lg w-[60%] bg-white">
                 <Typography variant="h5" className="text-center">Available jobs</Typography>
                 <div className="mt-4">
                     <Accordion
                       expanded={expanded === "panel1"}
                       onChange={handleChange}
                       sx={{ borderRadius: "12px", boxShadow: 3 }}
                     >
                       <AccordionSummary
                         expandIcon={<ExpandMoreIcon />}
                         aria-controls="panel1-content"
                         id="panel1-header"
                       >
                         <Typography sx={{ flexShrink: 0, fontWeight: "bold" }}>
                           Frontend Developer
                         </Typography>
                         <Typography sx={{ color: "text.secondary", ml: 2 }}>
                           Karachi · Full-time
                         </Typography>
                       </AccordionSummary>
                       <AccordionDetails>
                         <Typography sx={{ mb: 2 }}>
                         Lorem ipsum dolor sit amet consectetur adipisicing elit. Labore quisquam, recusandae totam iure at quas ipsam. Cumque facilis maxime adipisci.                           
                         </Typography>
                         <Button variant="contained" color="primary">
                           Easy Apply
                         </Button>
                       </AccordionDetails>
                     </Accordion>
                 </div>
               </div>
           
               <div className="p-2 rounded-2xl shadow-lg w-[20%] bg-white">
                 <Typography variant="h5" className="text-center">Nothin Now</Typography>
               </div>
             </div>
           </div>

           </>
    );

}

export default HomePage;


