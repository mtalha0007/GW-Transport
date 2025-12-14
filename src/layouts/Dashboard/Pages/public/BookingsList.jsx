"use client";

import {
  Box,
  Card,
  Toolbar,
  CardContent,
  Typography,
  Grid,
  Chip,
  Avatar,
  IconButton,
  Divider,
  Container,
  Drawer,
  AppBar,
  CardMedia,
  CircularProgress,
  Snackbar,
} from "@mui/material";
import {
  AccessTime,
  LocationOn,
  Person,
  CalendarToday,
  MoreVert,
  Phone,
} from "@mui/icons-material";
import { useContext, useEffect, useState } from "react";
import ApiServices from "../../../../services/Apis";

import { Images } from "../../../../assets/images";
import { Menu as MenuIcon, Close } from "@mui/icons-material";
import ConfirmationDialog from "../../../../components/confirmDialog";
import { AuthContext } from "../../../../Context/AuthContext";
import { useLocation, useNavigate } from "react-router-dom";
import { formatMinutesToTime } from "../../../../utils";
import moment from "moment";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import SimpleDialog from "../../../../components/dialog";

export default function PendingBookings() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [confirmationDialog, setConfirmationDialog] = useState(false);
  const { user, setUser } = useContext(AuthContext);
  const [copied, setCopied] = useState(false);
  const [copiedNumber, setCopiedNumber] = useState("");

  const { state } = useLocation();
  console.log(state);

  const navigate = useNavigate();

  const getData = async () => {
    try {
      const params = {
        driver_id: user?._id,
        status: state?.status,
        page: 1,
        limit: 9999,
      };
      const response = await ApiServices.getDriversBookings(params);
      console.log(response);
      setData(response?.data || []);
    } catch (error) {
      console.error("Error fetching bookings:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getData();
  }, [state]);

  const handleCopy = (e, number) => {
    e.stopPropagation();
    navigator.clipboard.writeText(number);
    setCopiedNumber(number);
    setCopied(true);
  };

  const handleDial = (e, number) => {
    e.stopPropagation();
    window.open(`tel:${number}`);
  };

  const toggleDrawer = (open) => {
    setDrawerOpen(open);
  };

  const getStatusColor = (statusId) => {
    switch (statusId) {
      case "Pending":
        return "#ff9800"; // Orange
      case "Go/On the way":
        return "#2196f3"; // Blue
      case "Arrived at pickup location":
        return "#673ab7"; // Deep Purple
      case "No show":
        return "#9e9e9e"; // Grey
      case "Collected":
        return "#3f51b5"; // Indigo
      case "Completed":
        return "#4caf50"; // Green
      case "Cancelled":
        return "#f44336"; // Red
      default:
        return "#757575"; // Default Grey
    }
  };

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            minHeight: "60vh",
          }}
        >
          <CircularProgress />
        </Box>
      </Container>
    );
  }
  return (
    <>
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
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Box sx={{ mb: 4 }}>
          <Typography
            variant="h4"
            component="h1"
            gutterBottom
            sx={{ fontWeight: 600, color: "#191d31" }}
          >
           {state?.status === "pending"
  ? "Pending Bookings"
  : state?.status === "active"
  ? "Current Bookings"
  : state?.status === "Completed"
  ? "Completed Bookings"
  : state?.status === "No Show"
  ? "No Show / Cancelled Bookings"
  : "Bookings"}

          </Typography>
          <Typography variant="subtitle1" color="text.secondary">
            {data.length} bookings awaiting confirmation
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {data.map((booking, index) => (
            <Grid item xs={12} sm={6} lg={4} key={index}>
              <Card
                sx={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  transition: "all 0.3s ease-in-out",
                  "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: "0 8px 25px rgba(0,0,0,0.15)",
                  },
                  border: "1px solid #e0e0e0",
                  borderRadius: 2,
                  cursor: "pointer",
                }}
                onClick={() => navigate(`/booking-detail/${booking._id} `)}
              >
                <CardContent sx={{ flexGrow: 1, p: 3 }}>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      mb: 2,
                    }}
                  >
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <Avatar
                        sx={{ bgcolor: "#1976d2", width: 40, height: 40 }}
                      >
                        <Person />
                      </Avatar>
                      <Box>
                        <Typography
                          variant="h6"
                          component="h3"
                          sx={{ fontWeight: 600, fontSize: "1.1rem" }}
                        >
                          {booking?.client_id? booking?.client_id?.name :booking.clientName}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {booking.bookingReference}
                        </Typography>
                      </Box>
                    </Box>
                  </Box>

                  {/* Vehicle category chip */}
                  <Box sx={{ mb: 2 }}>
                    <Chip
                      label={
                        booking.vehicleCategory?.toUpperCase() || "STANDARD"
                      }
                      size="small"
                      sx={{
                        bgcolor: "#14406f",
                        color: "white",
                        fontWeight: 600,
                        fontSize: "0.75rem",
                      }}
                    />
                    <Chip
                      label={booking.status}
                      size="small"
                      sx={{
                        bgcolor: getStatusColor(booking.status),
                        color: "white",
                        fontWeight: 600,
                        ml: 1,
                        fontSize: "0.75rem",
                      }}
                    />
                  </Box>

                  <Divider sx={{ my: 2 }} />

                  {/* Trip details */}
                  <Box sx={{ space: 2 }}>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        mb: 1.5,
                      }}
                    >
                      <LocationOn sx={{ fontSize: 20 }} />
                      <Box>
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{ fontSize: "0.75rem" }}
                        >
                          FROM
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 500 }}>
                          {booking.pickUpLocation}
                        </Typography>
                      </Box>
                    </Box>

                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        mb: 1.5,
                      }}
                    >
                      <LocationOn sx={{ fontSize: 20 }} />
                      <Box>
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{ fontSize: "0.75rem" }}
                        >
                          TO
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 500 }}>
                          {booking.dropOffLocation}
                        </Typography>
                      </Box>
                    </Box>

                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        mb: 1.5,
                      }}
                    >
                      <CalendarToday sx={{ fontSize: 20 }} />
                      <Box>
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{ fontSize: "0.75rem" }}
                        >
                          DATE
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 500 }}>
                          {moment.utc(booking.date).format("DD-MM-YYYY")}
                        </Typography>
                      </Box>
                    </Box>

                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        mb: 1.5,
                      }}
                    >
                      <AccessTime sx={{ fontSize: 20 }} />
                      <Box>
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{ fontSize: "0.75rem" }}
                        >
                          TIME
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 500 }}>
                          {formatMinutesToTime(booking.pickUpTime)}
                        </Typography>
                      </Box>
                    </Box>

                    {booking.passengerContact && (
                      <Box
                        sx={{ display: "flex", alignItems: "center", gap: 1 }}
                      >
                        <Phone sx={{ fontSize: 20 }} />
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "end",
                            gap: 1,
                            cursor: "pointer",
                          }}
                        >
                          <Box sx={{ flexGrow: 1 }}>
                            <Typography
                              variant="caption"
                              color="text.secondary"
                            >
                              CONTACT
                            </Typography>
                            <Typography
                              variant="body2"
                              sx={{
                                fontWeight: 500,
                                textDecoration: "underline",
                              }}
                              onClick={(e) =>
                                handleDial(e, booking.passengerContact)
                              }
                            >
                              {booking?.passengerContact || "-"}
                            </Typography>
                          </Box>

                          {/* Copy Icon */}
                          <IconButton
                            size="small"
                            onClick={(e) =>
                              handleCopy(e, booking.passengerContact)
                            }
                          >
                            <ContentCopyIcon fontSize="small" />
                          </IconButton>

                          {/* Snackbar ko component ke end me ek hi jagah rakhein */}
                        </Box>
                      </Box>
                    )}
                  </Box>
                </CardContent>

                {/* Status footer */}
              </Card>
            </Grid>
          ))}
        </Grid>

        {data.length === 0 && (
          <Box sx={{ textAlign: "center", py: 8 }}>
            <Typography variant="h6" color="text.secondary">
              {state?.status == "pending"
                ? "No pending bookings found"
                : "No Active bookings found"}
            </Typography>
          </Box>
        )}
      </Container>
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
      <Snackbar
        open={copied}
        autoHideDuration={2000}
        onClose={() => setCopied(false)}
        message={`Number ${copiedNumber} copied to clipboard`}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "center",
        }}
      />

     
    </>
  );
}
