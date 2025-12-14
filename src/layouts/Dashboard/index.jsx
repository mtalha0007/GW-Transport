import { Outlet } from "react-router-dom"
import Header from "./Header"
import Sidebar from "./Sidebar"
import { Box } from "@mui/material"


const DashboardLayout = () => {
  return (
    <Box sx={{ display: "flex", height: "100vh" }}>
    
      <Box
        component="nav"
        sx={{
          width: 242,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: 242,
            boxSizing: "border-box",
          },
        }}
      >
        <Sidebar />
      </Box>


      <Box component="main" sx={{ flexGrow: 1, display: "flex", flexDirection: "column",overflowX:'hidden'}}>
        
        <Box component="header" sx={{ position: "sticky", top: 0, zIndex: 1100 ,  margin: "10px 20px"}}>
          <Header />
        </Box>

        <Box sx={{ flexGrow: 1, p: '24px' }}>
     
          <Outlet />
        </Box>
      </Box>
    </Box>
  )
}

export default DashboardLayout

