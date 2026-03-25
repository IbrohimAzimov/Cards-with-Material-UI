import CustomButton from "../UI/CustomButton";
import { FaCreditCard } from "react-icons/fa6";
import { AiOutlineClose } from "react-icons/ai";

import {
    Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Grid,
  Stack,
  Typography,
} from "@mui/material";
import { Product } from "../constants/data";
import { useState } from "react";

export default function Home() {
  const [showModal, setShowModal] = useState(false);
  return (
    <>
    <Typography variant="h3">
        This is the cards when you click button Show modal you can see cards when you click button close in the end Close the card be unvisible.
    </Typography><br /><br />
      <CustomButton color={"primary"} onClick={() => setShowModal(true)} >
        Show Modal
      </CustomButton>
      <br />
      <br />
      <br />
      <br />

<Stack>
      {showModal && (
        <Grid container spacing={2} justifyContent={'center'}>
          {Product?.map((item) => (
            <Grid item xs={12} sm={6} md={3} lg={2} >
              <Card sx={{maxWidth: 350}}>
                <CardMedia
                  component={"img"}
                  image={item.image}
                  title="image"
                  sx={{ width: "100%", height: "480px" }}
                />

                <CardContent>
                  <Typography color="primary" fontWeight={600} fontSize={25}> {item.price} <FaCreditCard /> </Typography>
                  <Typography color="secondary" fontWeight={700}> {item.old__price} </Typography>
                  <Box sx={{ background: "yellow", width:"150px" }}> {item.mark} </Box>
                  <Typography> {item.title} </Typography>
                  <Typography color="secondary"> {item.desc} </Typography>
                </CardContent>

                <CardActions>
                  <Button
                    sx={{width: '95%'}}
                    onClick={() => setShowModal(false)}
                    color={"primary"}
                    variant={"contained"}
                  >
                    Close
                  </Button>
                </CardActions>
              </Card>
              
            </Grid>
            
          ))}
          <br />
                <Button
                    sx={{width: '30%', margin: '30px auto', gap: '20px', padding: '10px 0', fontSize: '20px'}}
                    onClick={() => setShowModal(false)}
                    color={"error"}
                    variant={"contained"}
                  >
                      <AiOutlineClose />  Close
                  </Button>     
        </Grid>
        
      )}
      </Stack>
                           
    </>
  );
}

