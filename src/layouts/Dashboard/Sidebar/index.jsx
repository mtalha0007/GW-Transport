import { Box, Collapse, List, ListItemButton, ListItemIcon, ListItemText } from "@mui/material";

import { useLocation, useNavigate } from "react-router-dom";
import { Images } from "../../../assets/images";
import {Navigation,PublicNavigation} from "./navigation";
import { useState } from "react";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";



const Sidebar = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const [openMenus, setOpenMenus] = useState({});

  const handleToggle = (name) => {
    setOpenMenus((prev) => ({
      ...prev,
      [name]: !prev[name],
    }));
  };

  return (
    <Box
      sx={{
        width: '210px !important',
        height: "93.5vh",
        bgcolor: "#191d31", // Dark background
        color: "white", // White text
        padding: 2,
        position: "fixed", // Fixed on the left
        top: 0,
        left: 0,
        display: "flex",
        flexDirection: "column",
        margin: "7px",
        borderRadius: "20px"
      }}
    >
      <Box
        sx={{
          height: 'calc(100vh - 60px)',
          overflowY: 'scroll',
          '&::-webkit-scrollbar': {
            width: '8px', // Set the width of the scrollbar
          },
          '&::-webkit-scrollbar-thumb': {
            backgroundColor: '#3498db', // Change the scrollbar thumb color
            borderRadius: '4px',
          },
          '&::-webkit-scrollbar-track': {
            backgroundColor: 'transparent', // Change the scrollbar track color
          },
        }}
      >

        <Box sx={{ display: 'flex', justifyContent: 'center' }}>


          <Box component={'img'} src={Images.whiteLogo} width={'150px'} sx={{ textAlign: 'center', margin: '0 auto' }}>

          </Box>
        </Box>
        <List >
          {Navigation .map((item) => (
            <div key={item.name}>
              <ListItemButton
                sx={{
                  gap: 1,
                  display: "flex",
                  alignItems: "center",
                  mb:2
                }}
                onClick={() => {
                  if (item.child) {
                    navigate(item.path);
                    handleToggle(item.name);
                  } else {
                    navigate(item.path);
                  }
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: "30px",
                    color: location.pathname === item.path ? "#0076bf" : "white",
                  }}
                >
                  {item.icon}
                </ListItemIcon>

                <ListItemText
                  primary={item.name}
                  sx={{
                    ".MuiTypography-root": {
                      fontSize: "16px",
                      fontWeight: 500,
                      color: location.pathname === item.path ? "#0076bf" : "white",
                    },
                  }}
                />

                {/* Dropdown Indicator */}
                {item.child && (openMenus[item.name] ? <ExpandLessIcon /> : <ExpandMoreIcon />)}
              </ListItemButton>

              {/* Child Menu */}
              {item.child && (
                <Collapse in={openMenus[item.name]} timeout="auto" unmountOnExit>
                  <List component="div" disablePadding>
                    {item.child.map((childItem) => (
                      <ListItemButton
                        key={childItem.name}
                        sx={{ pl: 4 }}
                        onClick={() => navigate(childItem.path)}
                      >
                        <ListItemIcon
                          sx={{
                            minWidth: "30px",
                            color: location.pathname === childItem.path ? "#0076bf" : "white",
                          }}
                        >
                          {childItem.icon}
                        </ListItemIcon>
                        <ListItemText
                          primary={childItem.name}
                          sx={{
                            ".MuiTypography-root": {
                              fontSize: "14px",
                              fontWeight: 500,
                              color: location.pathname === childItem.path ? "#0076bf" : "white",
                            },
                          }}
                        />
                      </ListItemButton>
                    ))}
                  </List>
                </Collapse>
              )}
            </div>
          ))}
        </List>
      </Box>



    </Box>
  );
};

export default Sidebar;
