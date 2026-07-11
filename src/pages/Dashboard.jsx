import { Box, Paper, Typography, Button, Stack } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();
  return (
    <Box sx={{minHeight:"100vh",bgcolor:"#FFF8FB",display:"flex",justifyContent:"center",alignItems:"center",p:3}}>
      <Paper elevation={6} sx={{width:700,p:5,borderRadius:4,textAlign:"center"}}>
        <Typography sx={{fontSize:36,fontWeight:"bold",color:"#C2185B",fontFamily:"Bahnschrift, Segoe UI, sans-serif"}}>
          Floral Fantacy World
        </Typography>
        <Typography sx={{mt:1,mb:5,color:"#666"}}>Retail Billing & Inventory System</Typography>
        <Stack spacing={2}>
          <Button variant="contained" onClick={()=>navigate("/billing")}>Billing</Button>
          <Button variant="contained" onClick={()=>navigate("/products")}>Products</Button>
          <Button variant="contained" onClick={()=>navigate("/reports")}>Reports</Button>
          <Button variant="outlined" color="error" onClick={()=>navigate("/")}>Logout</Button>
        </Stack>
      </Paper>
    </Box>
  );
}
