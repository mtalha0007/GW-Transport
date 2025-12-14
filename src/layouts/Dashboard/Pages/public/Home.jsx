"use client";

import { useContext, useEffect, useState } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  AppBar,
  Toolbar,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  useTheme,
  useMediaQuery,
  Divider,
  CardMedia,
  InputLabel,
} from "@mui/material";
import {
  Menu as MenuIcon,
  DirectionsCar,
  CheckCircle,
  Schedule,
  Close,
  Cancel,
  DoneAll,
} from "@mui/icons-material";
import { Images } from "../../../../assets/images";
import { Controller, useForm } from "react-hook-form";
import InputField from "../../../../components/input";
import ApiServices from "../../../../services/Apis";
import { AuthContext } from "../../../../Context/AuthContext";
import ConfirmationDialog from "../../../../components/confirmDialog";
import {
  ErrorToaster,
  SuccessToaster,
} from "../../../../components/newToaster";
import { useNavigate } from "react-router-dom";
import SelectField from "../../../../components/select";

// Mock data for bookings
const mockBookings = {
  pending: [
    {
      id: 1,
      client: "John Smith",
      destination: "Grand Canyon",
      date: "2024-01-15",
      time: "09:00 AM",
    },
    {
      id: 2,
      client: "Sarah Johnson",
      destination: "Yellowstone",
      date: "2024-01-15",
      time: "02:00 PM",
    },
    {
      id: 3,
      client: "Mike Davis",
      destination: "Yosemite",
      date: "2024-01-16",
      time: "11:00 AM",
    },
  ],
  completed: [
    {
      id: 4,
      client: "Emma Wilson",
      destination: "Zion National Park",
      date: "2024-01-14",
      time: "08:00 AM",
    },
    {
      id: 5,
      client: "David Brown",
      destination: "Bryce Canyon",
      date: "2024-01-13",
      time: "10:00 AM",
    },
    {
      id: 6,
      client: "Lisa Garcia",
      destination: "Arches National Park",
      date: "2024-01-12",
      time: "09:30 AM",
    },
  ],
};

export default function Home() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [vehicleDialogOpen, setVehicleDialogOpen] = useState(false);
  const [vehicleNumber, setVehicleNumber] = useState("");
  const [displayVehicleNumber, setDisplayVehicleNumber] = useState("");
  const { user, setUser } = useContext(AuthContext);
  const [confirmationDialog, setConfirmationDialog] = useState(false);
  const [driverStats, setDriverStats] = useState([]);
  const [driverData, setDriverData] = useState([]);
  const [data, setData] = useState([]);
  const navigate = useNavigate();

  const getVehicleData = async () => {
    const obj = {
      page: 1,
      limit: 9999,
    };
    try {
      const data = await ApiServices.getVehicles(obj);

      setData(data?.data?.vehicles);
    } catch (error) {
      console.error("Error fetching location:", error);
    }
  };

  useEffect(() => {
    getVehicleData();
  }, []);

  console.log(user);
  const {
    register,
    handleSubmit,
    getValues,
    setValue,
    control,
    formState: { errors },
  } = useForm();

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const handleVehicleSubmit = async (data) => {
    const obj = {
      id: user?._id,
      vehicle_no: data?.vehicle_no?.name,
    };
    try {
      const promise = ApiServices.UpdateDriver(obj);
      const response = await promise;

      SuccessToaster(response?.message);

      setVehicleDialogOpen(false);
      getData();
      //   navigate("/home");
    } catch (error) {
      ErrorToaster(error);
    } finally {
      setLoader(false);
    }
  };
  const getData = async (type) => {
    const obj = {
      id: user?._id,
    };
    try {
      const data = await ApiServices.GetDriverById(obj);
      setDriverData(data?.data?.agent);
      setValue("vehicle_no", data?.data?.agent?.vehicle_no || "");
      console.log(data);
    } catch (error) {
      console.error("Error fetching location:", error);
    }
  };

  const getDiverStats = async () => {
    const obj = {
      driver_id: user?._id,
    };
    try {
      const data = await ApiServices.getDriverStats(obj);
      console.log(data);
      setDriverStats(data);
    } catch (error) {
      console.error("Error fetching location:", error);
    }
  };

  useEffect(() => {
    getDiverStats();
    getData();
  }, []);

  const toggleDrawer = (open) => {
    setDrawerOpen(open);
  };

  return (
    <Box sx={{ flexGrow: 1, minHeight: "100vh", backgroundColor: "#f5f7fa" }}>
      {/* Header */}
      <AppBar
        position="static"
        elevation={0}
        sx={{
          backgroundColor: "white",
          borderBottom: "1px solid #e0e0e0",
          color: "#333",
        }}
      >
        <Toolbar sx={{ justifyContent: "space-between", px: { xs: 2, md: 3 } }}>
          {/* Logo */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              height: "53px",
              mt: 1,
            }}
          >
            <CardMedia
              onClick={() => navigate("/home")}
              component="img"
              image={Images.colorLogo}
              alt="Logo"
              sx={{
                height: "150px",
                objectFit: "contain",
                cursor: "pointer",
              }}
            />
          </Box>
          {/* Breadcrumb Menu Icon */}
          <IconButton
            edge="end"
            color="inherit"
            onClick={() => toggleDrawer(true)}
            sx={{
              backgroundColor: "#f5f5f5",
              "&:hover": { backgroundColor: "#e0e0e0" },
            }}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* Drawer */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => toggleDrawer(false)}
        PaperProps={{
          sx: {
            width: { xs: "100%", sm: 350 },
            backgroundColor: "#fafafa",
          },
        }}
      >
        <Box sx={{ p: 2 }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 2,
              height: "40px",
            }}
          >
            <CardMedia
              onClick={() => navigate("/home")}
              component="img"
              image={Images.colorLogo}
              alt="Logo"
              sx={{
                width: "auto",
                height: "150px",
                objectFit: "contain",
                cursor: "pointer",
              }}
            />
            <IconButton onClick={() => toggleDrawer(false)}>
              <Close />
            </IconButton>
          </Box>

          <Divider sx={{ mb: 2 }} />

          {/* Pending Bookings */}
          <Typography
            variant="subtitle1"
            sx={{ fontWeight: 600, mb: 5, cursor: "pointer" }}
            onClick={() =>
              navigate("/bookings-list", {
                state: { status: "pending" },
              })
            }
          >
            Pending Bookings
          </Typography>
          {/* <List dense sx={{ mb: 2 }}>
            {mockBookings.pending.map((booking) => (
              <ListItem
                key={booking.id}
                sx={{
                  backgroundColor: "white",
                  borderRadius: 1,
                  mb: 1,
                  border: "1px solid #e0e0e0",
                }}
              >
                <ListItemIcon>
                  <Schedule sx={{ color: "#f57c00" }} />
                </ListItemIcon>
                <ListItemText
                  primary={booking.client}
                  secondary={`${booking.destination} • ${booking.date} ${booking.time}`}
                  primaryTypographyProps={{ fontSize: "0.9rem", fontWeight: 500 }}
                  secondaryTypographyProps={{ fontSize: "0.8rem" }}
                />
              </ListItem>
            ))}
          </List> */}

          {/* Completed Bookings */}
          <Typography
            variant="subtitle1"
            sx={{ fontWeight: 600, mb: 5, cursor: "pointer" }}
            onClick={() =>
              navigate("/bookings-list", {
                state: { status: "active" },
              })
            }
          >
            Current Bookings
            
          </Typography>
          <Typography
            variant="subtitle1"
            sx={{ fontWeight: 600, mb: 5, cursor: "pointer" }}
            onClick={() =>
              navigate("/bookings-list", {
                state: { status: "No Show" },
              })
            }
          >
                        No Show /Cancelled Bookings

          </Typography>
          <Typography
            variant="subtitle1"
            sx={{ fontWeight: 600, mb: 5, cursor: "pointer" }}
            onClick={() =>
              navigate("/bookings-list", {
                state: { status: "Completed" },
              })
            }
          >
                        Completed Bookings

          </Typography>
          <Typography
            variant="subtitle1"
            sx={{ fontWeight: 600, mb: 5, cursor: "pointer" }}
            onClick={() => setConfirmationDialog(true)}
          >
            Logout
          </Typography>
          {/* <List dense>
            {mockBookings.completed.map((booking) => (
              <ListItem
                key={booking.id}
                sx={{
                  backgroundColor: "white",
                  borderRadius: 1,
                  mb: 1,
                  border: "1px solid #e0e0e0",
                }}
              >
                <ListItemIcon>
                  <CheckCircle sx={{ color: "#4caf50" }} />
                </ListItemIcon>
                <ListItemText
                  primary={booking.client}
                  secondary={`${booking.destination} • ${booking.date} ${booking.time}`}
                  primaryTypographyProps={{ fontSize: "0.9rem", fontWeight: 500 }}
                  secondaryTypographyProps={{ fontSize: "0.8rem" }}
                />
              </ListItem>
            ))}
          </List> */}
        </Box>
      </Drawer>

      {/* Main Content */}
      <Box sx={{ p: { xs: 2, md: 3 } }}>
        <Typography
          variant="h5"
          sx={{
            fontWeight: 700,
            mb: 3,
            color: "#333",
            textAlign: "center",
          }}
        >
          Driver Dashboard
        </Typography>

        {/* Three Cards */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              md: "repeat(3, 1fr)",
            },
            gap: 3,
            maxWidth: "900px",
            mx: "auto",
          }}
        >
          {/* Vehicle Number Card */}
          <Card
            sx={{
              borderRadius: "12px",

              background: "linear-gradient(135deg, #1976d2 0%, #1565c0 100%)",
              color: "white",
              cursor: "pointer",
              transition:
                "transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out",
              "&:hover": {
                transform: "translateY(-4px)",
                boxShadow: "0 8px 25px rgba(25, 118, 210, 0.3)",
              },
            }}
            onClick={() => setVehicleDialogOpen(true)}
          >
            <CardContent sx={{ textAlign: "center", py: 4 }}>
              <DirectionsCar sx={{ fontSize: 48, mb: 2, opacity: 0.9 }} />
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                Vehicle Number
              </Typography>
              <Typography
                variant="h4"
                sx={{ fontWeight: 700, mb: 1, wordWrap: " break-word" }}
              >
                {driverData?.vehicle_no || ""}
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.8 }}>
                Click to {driverData?.vehicle_no ? "update" : "set"} vehicle
              </Typography>
            </CardContent>
          </Card>

          {/* Pending Bookings Card */}
        {/* Pending Bookings */}
<Card
  sx={{
    borderRadius: "12px",
    cursor: "pointer",
    background: "linear-gradient(135deg, #ffb74d 0%, #f57c00 100%)", // Orange gradient
    color: "white",
    transition: "transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out",
    "&:hover": {
      transform: "translateY(-4px)",
      boxShadow: "0 8px 25px rgba(245, 124, 0, 0.3)",
    },
  }}
  onClick={() => navigate("/bookings-list", { state: { status: "pending" } })}
>
  <CardContent sx={{ textAlign: "center", py: 4 }}>
    <Schedule sx={{ fontSize: 48, mb: 2, opacity: 0.9 }} />
    <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
      Pending Bookings
    </Typography>
    <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
      {driverStats?.pendingBookings}
    </Typography>
    <Typography variant="body2" sx={{ opacity: 0.8 }}>
      Awaiting confirmation
    </Typography>
  </CardContent>
</Card>

{/* Current Bookings */}
<Card
  sx={{
    borderRadius: "12px",
    cursor: "pointer",
    background: "linear-gradient(135deg, #2196f3 0%, #1976d2 100%)", // Blue gradient
    color: "white",
    transition: "transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out",
    "&:hover": {
      transform: "translateY(-4px)",
      boxShadow: "0 8px 25px rgba(76, 175, 80, 0.3)",
    },
  }}
  onClick={() => navigate("/bookings-list", { state: { status: "active" } })}
>
  <CardContent sx={{ textAlign: "center", py: 4 }}>
    <CheckCircle sx={{ fontSize: 48, mb: 2, opacity: 0.9 }} />
    <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
      Current Bookings
    </Typography>
    <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
      {driverStats?.currentBooking}
    </Typography>
    <Typography variant="body2" sx={{ opacity: 0.8 }}>
      Ongoing rides in progress
    </Typography>
  </CardContent>
</Card>

{/* No Show / Cancelled Bookings */}
<Card
  sx={{
    borderRadius: "12px",
    cursor: "pointer",
    background: "linear-gradient(135deg, #ef5350 0%, #c62828 100%)", // Red gradient
    color: "white",
    transition: "transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out",
    "&:hover": {
      transform: "translateY(-4px)",
      boxShadow: "0 8px 25px rgba(239, 83, 80, 0.3)",
    },
  }}
  onClick={() => navigate("/bookings-list", { state: { status: "No Show" } })}
>
  <CardContent sx={{ textAlign: "center", py: 4 }}>
    <Cancel sx={{ fontSize: 48, mb: 2, opacity: 0.9 }} />
    <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
      No Show / Cancelled
    </Typography>
    <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
      {driverStats?.noShowBookings}
    </Typography>
    <Typography variant="body2" sx={{ opacity: 0.8 }}>
      Cancelled or missed rides
    </Typography>
  </CardContent>
</Card>

{/* Completed Bookings */}
<Card
  sx={{
    borderRadius: "12px",
    cursor: "pointer",
    background: "linear-gradient(135deg, #4caf50 0%, #2e7d32 100%)", 

   
    color: "white",
    transition: "transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out",
    "&:hover": {
      transform: "translateY(-4px)",
      boxShadow: "0 8px 25px rgba(33, 150, 243, 0.3)",
    },
  }}
  onClick={() => navigate("/bookings-list", { state: { status: "Completed" } })}
>
  <CardContent sx={{ textAlign: "center", py: 4 }}>
    <DoneAll sx={{ fontSize: 48, mb: 2, opacity: 0.9 }} />
    <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
      Completed Bookings
    </Typography>
    <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
      {driverStats?.completedBookings}
    </Typography>
    <Typography variant="body2" sx={{ opacity: 0.8 }}>
      Successfully finished rides
    </Typography>
  </CardContent>
</Card>

        </Box>
      </Box>

      {/* Vehicle Number Dialog */}
      <Dialog
        open={vehicleDialogOpen}
        onClose={() => setVehicleDialogOpen(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: { borderRadius: 2 },
        }}
      >
        <DialogTitle sx={{ fontWeight: 600, pb: 1 }}>
          Select Vehicle
        </DialogTitle>

        <form onSubmit={handleSubmit(handleVehicleSubmit)}>
          <DialogContent sx={{ pt: 2 }}>
          <Controller
  name="vehicle_no"
  defaultValue=""
  control={control}
  rules={{ required: "Please select vehicle No." }}
  render={({ field }) => (
    <SelectField
      size="small"
      label="Vehicle No *"
      fullWidth
      options={
        data?.map((item) => ({
          id: item._id, // use unique ID
          name: `${item.car_type} (${item.plate_number})`, // car_type (plate_no)
        })) || []
      }
      selected={field.value}
      onSelect={(value) => field.onChange(value)}
      error={errors?.vehicle_no?.message}
    />
  )}
/>

          </DialogContent>

          <DialogActions sx={{ p: 3, pt: 2 }}>
            <Button
              onClick={() => setVehicleDialogOpen(false)}
              sx={{ textTransform: "none" }}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="contained"
              sx={{
                textTransform: "none",
                px: 3,
              }}
            >
              Submit
            </Button>
          </DialogActions>
        </form>
      </Dialog>
      <ConfirmationDialog
        open={confirmationDialog}
        onClose={() => setConfirmationDialog(false)}
        message={"Are you sure you want to logout?"}
        action={async () => {
          setConfirmationDialog(false);
          await new Promise((resolve) => {
            localStorage.clear();
            setUser("");
            resolve();
          });
          navigate("/");
        }}
      />
    </Box>
  );
}
