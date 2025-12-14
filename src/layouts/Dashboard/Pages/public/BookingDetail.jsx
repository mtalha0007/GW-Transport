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
  Phone,
  FlightTakeoff,
  LocalTaxi,
  Work,
  AttachMoney,
  Payment,
} from "@mui/icons-material";
import { useContext, useEffect, useState } from "react";
import ApiServices from "../../../../services/Apis";
import { Images } from "../../../../assets/images";
import { Menu as MenuIcon, Close } from "@mui/icons-material";
import ConfirmationDialog from "../../../../components/confirmDialog";
import { AuthContext } from "../../../../Context/AuthContext";
import { useNavigate, useParams } from "react-router-dom";
import { formatMinutesToTime } from "../../../../utils";
import moment from "moment";
import EditIcon from "@mui/icons-material/Edit";
import SimpleDialog from "../../../../components/dialog";
import SelectField from "../../../../components/select";
import { useForm } from "react-hook-form";
import { PrimaryButton } from "../../../../components/buttons";
import {
  ErrorToaster,
  SuccessToaster,
} from "../../../../components/newToaster";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import PhoneIcon from "@mui/icons-material/Phone";

export default function PendingBookings() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [confirmationDialog, setConfirmationDialog] = useState(false);
  const [openStatusDialog, setOpenStatusDialog] = useState(false);
  const [status, setStatus] = useState("");
  const { user, setUser } = useContext(AuthContext);
  const [copied, setCopied] = useState(false);

  
  const {
    register,
    handleSubmit,
    getValues,
    setValue,
    control,
    formState: { errors },
  } = useForm();
  const { id } = useParams();
  const navigate = useNavigate();

  const getData = async () => {
    try {
      const params = {
        id: id,
      };
      const response = await ApiServices.getBookingsById(params);
      console.log(response);
      setData(response?.data?.booking || []);
    } catch (error) {
      console.error("Error fetching bookings:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText(data?.passengerContact);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDial = () => {
    window.open(`tel:${data?.passengerContact}`);
  };
  const toggleDrawer = (open) => {
    setDrawerOpen(open);
  };

  const getVehicleCategoryColor = (category) => {
    switch (category?.toLowerCase()) {
      case "vip":
        return "#9c27b0";
      case "luxury":
        return "#ff9800";
      case "standard":
        return "#2196f3";
      default:
        return "#757575";
    }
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

  const ChangeStatus = async (data) => {
    const obj = {
      id: id,
      status: data?.status,
    };
    try {
      const promise = ApiServices.UpdateBooking(obj);
      const response = await promise;

      SuccessToaster(response?.message);
      setOpenStatusDialog(false);

      getData();
    } catch (error) {
      ErrorToaster(error);
    } finally {
    }
  };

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

      {/* Main Booking Detail Content */}
      <Container
        maxWidth="lg"
        sx={{ py: { xs: 2, md: 4 }, px: "0px !important" }}
      >
        {data && (
          <Card
            sx={{
              borderRadius: { xs: 0, sm: 2 },
              boxShadow: { xs: 0, sm: 3 },
              overflow: "hidden",
            }}
          >
            {/* Header Section */}
            <Box
              sx={{
                // background: "linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)",
                color: "white",
                p: { xs: 2, md: 3 },
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  mb: 2,
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                  <Avatar
                    sx={{
                      width: { xs: 50, md: 60 },
                      height: { xs: 50, md: 60 },
                    }}
                  >
                    <Person sx={{ fontSize: { xs: 24, md: 30 } }} />
                  </Avatar>
                  <Box>
                    <Typography
                      variant="h5"
                      sx={{
                        color: "black",
                        fontWeight: 600,
                        fontSize: { xs: "1.2rem", md: "1.5rem" },
                      }}
                    >
                      {data.invoice_number}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ opacity: 0.9, color: "black" }}
                    >
                      Booking Reference #{data.bookingReference}
                    </Typography>
                  </Box>
                </Box>

                <Chip
                  onClick={() => {
                    if (data.status != "Completed") {
                      setOpenStatusDialog(true);
                    }
                  }}
                  label={data.status}
                  onDelete={() => {
                    if (data.status != "Completed") {
                      setOpenStatusDialog(true);
                    }
                  }}
                  deleteIcon={<EditIcon sx={{ color: "white !important" }} />}
                  sx={{
                    bgcolor: getStatusColor(data.status),
                    color: "white",
                    cursor: "pointer",
                    fontWeight: 600,
                    "& .MuiChip-deleteIcon": {
                      margin: 0,
                      pr: 2,
                    },
                  }}
                />
              </Box>
            </Box>

            <CardContent sx={{ p: { xs: 2, md: 3 } }}>
              {/* Trip Information */}
              <Box sx={{ mb: 3 }}>
                <Typography
                  variant="h6"
                  sx={{ fontWeight: 600, mb: 2, color: "#1976d2" }}
                >
                  Trip Information
                </Typography>
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        mb: 2,
                      }}
                    >
                      <LocationOn sx={{ color: "#4caf50", fontSize: 20 }} />
                      <Box>
                        <Typography variant="caption" color="text.secondary">
                          PICKUP LOCATION
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 500 }}>
                          {data.pickUpLocation}
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        mb: 2,
                      }}
                    >
                      <LocationOn sx={{ color: "#f44336", fontSize: 20 }} />
                      <Box>
                        <Typography variant="caption" color="text.secondary">
                          DROP-OFF LOCATION
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 500 }}>
                          {data.dropOffLocation}
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        mb: 2,
                      }}
                    >
                      <CalendarToday sx={{ color: "#2196f3", fontSize: 20 }} />
                      <Box>
                        <Typography variant="caption" color="text.secondary">
                          DATE
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 500 }}>
                          {moment.utc(data.date).format("DD-MM-YYYY")}
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                  {/* <Grid item xs={12} sm={6}>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        mb: 2,
                      }}
                    >
                      <CalendarToday sx={{ color: "#ff9800", fontSize: 20 }} />
                      <Box>
                        <Typography variant="caption" color="text.secondary">
                          PICKUP DATE
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 500 }}>
                          {data.pickup_date ?moment(data.pickup_date).format("DD-MM-YYYY") :"-"}
                        </Typography>
                      </Box>
                    </Box>
                  </Grid> */}
                  <Grid item xs={12} sm={6}>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        mb: 2,
                      }}
                    >
                      <AccessTime sx={{ color: "#ff9800", fontSize: 20 }} />
                      <Box>
                        <Typography variant="caption" color="text.secondary">
                          PICKUP TIME
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 500 }}>
                          {formatMinutesToTime(data.pickUpTime)}
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                  {/* <Grid item xs={12} sm={6}>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        mb: 2,
                      }}
                    >
                      <AttachMoney sx={{ color: "#4caf50", fontSize: 20 }} />
                      <Box>
                        <Typography variant="caption" color="text.secondary">
                          PRICE
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 500 }}>
                          {data.price ? ` ${data.currency ? data.currency :"AED"}  ${data.price} ` : "-"}
                        </Typography>
                      </Box>
                    </Box>
                  </Grid> */}

                  {/* Payment Type */}
                  <Grid item xs={12} sm={6}>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        mb: 2,
                      }}
                    >
                      <Payment sx={{ color: "#2196f3", fontSize: 20 }} />
                      <Box>
                        <Typography variant="caption" color="text.secondary">
                          PAYMENT TYPE
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 500 }}>
                          {data.payment_type || "-"}
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                </Grid>
              </Box>

              <Divider sx={{ my: 3 }} />

              {/* Passenger Details */}
              <Box sx={{ mb: 3 }}>
                <Typography
                  variant="h6"
                  sx={{ fontWeight: 600, mb: 2, color: "#1976d2" }}
                >
                  Passenger Details
                </Typography>
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        mb: 2,
                      }}
                    >
                      <Person sx={{ color: "#9c27b0", fontSize: 20 }} />
                      <Box>
                        <Typography variant="caption" color="text.secondary">
                          CLIENT NAME
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 500 }}>
                        {data?.client_id? data?.client_id?.name :data.clientName}
                        </Typography>
                      </Box>
                    </Box>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        mb: 2,
                      }}
                    >
                      <Person sx={{ color: "#9c27b0", fontSize: 20 }} />
                      <Box>
                        <Typography variant="caption" color="text.secondary">
                          PASSENGER NAME
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 500 }}>
                          {data.passengerName}
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        mb: 2,
                      }}
                    >
                      <Phone sx={{ color: "#4caf50", fontSize: 20 }} />
                      <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1,
        cursor: "pointer",
      }}
    >
      <Box sx={{ flexGrow: 1 }}>
        <Typography variant="caption" color="text.secondary">
          CONTACT
        </Typography>
        <Typography
          variant="body2"
          sx={{ fontWeight: 500, textDecoration: "underline" }}
          onClick={handleDial}
        >
          {data?.passengerContact || "-"}
        </Typography>
      </Box>

      {/* Copy Icon */}
      <IconButton size="small" onClick={handleCopy}>
        <ContentCopyIcon fontSize="small" />
      </IconButton>

     

      {/* Snackbar Notification */}
      <Snackbar
        open={copied}
        autoHideDuration={2000}
        message="Number copied to clipboard"
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      />
    </Box>
                    </Box>
                  </Grid>
                </Grid>

                {/* Passenger Quantities */}
                <Box sx={{ mt: 2 }}>
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{ mb: 1, display: "block" }}
                  >
                    PASSENGER COUNT
                  </Typography>
                  <Grid container spacing={1}>
                    {data.passengerQty && (
                      <>
                        <Grid item xs={6} sm={3}>
                          <Box
                            sx={{
                              textAlign: "center",
                              p: 1,
                              bgcolor: "#f5f5f5",
                              borderRadius: 1,
                            }}
                          >
                            <Typography
                              variant="h6"
                              sx={{ fontWeight: 600, color: "#1976d2" }}
                            >
                              {data.passengerQty.adult || "0"}
                            </Typography>
                            <Typography variant="caption">Adults</Typography>
                          </Box>
                        </Grid>
                        <Grid item xs={6} sm={3}>
                          <Box
                            sx={{
                              textAlign: "center",
                              p: 1,
                              bgcolor: "#f5f5f5",
                              borderRadius: 1,
                            }}
                          >
                            <Typography
                              variant="h6"
                              sx={{ fontWeight: 600, color: "#ff9800" }}
                            >
                              {data.passengerQty.child || "0"}
                            </Typography>
                            <Typography variant="caption">Children</Typography>
                          </Box>
                        </Grid>
                        <Grid item xs={6} sm={3}>
                          <Box
                            sx={{
                              textAlign: "center",
                              p: 1,
                              bgcolor: "#f5f5f5",
                              borderRadius: 1,
                            }}
                          >
                            <Typography
                              variant="h6"
                              sx={{ fontWeight: 600, color: "#4caf50" }}
                            >
                              {data.passengerQty.booster || "0"}
                            </Typography>
                            <Typography variant="caption">Booster</Typography>
                          </Box>
                        </Grid>
                        <Grid item xs={6} sm={3}>
                          <Box
                            sx={{
                              textAlign: "center",
                              p: 1,
                              bgcolor: "#f5f5f5",
                              borderRadius: 1,
                            }}
                          >
                            <Typography
                              variant="h6"
                              sx={{ fontWeight: 600, color: "#9c27b0" }}
                            >
                              {data.passengerQty.infant || "0"}
                            </Typography>
                            <Typography variant="caption">Infants</Typography>
                          </Box>
                        </Grid>
                      </>
                    )}
                  </Grid>
                </Box>
              </Box>

              <Divider sx={{ my: 3 }} />

              {/* Service Details */}
              <Box sx={{ mb: 3 }}>
                <Typography
                  variant="h6"
                  sx={{ fontWeight: 600, mb: 2, color: "#1976d2" }}
                >
                  Service Details
                </Typography>
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        mb: 2,
                      }}
                    >
                      <LocalTaxi
                        sx={{
                          color: getVehicleCategoryColor(data.vehicleCategory),
                          fontSize: 20,
                        }}
                      />
                      <Box>
                        <Typography variant="caption" color="text.secondary">
                          VEHICLE CATEGORY
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 500 }}>
                          {data.vehicleCategory?.toUpperCase()}
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        mb: 2,
                      }}
                    >
                      <FlightTakeoff sx={{ color: "#2196f3", fontSize: 20 }} />
                      <Box>
                        <Typography variant="caption" color="text.secondary">
                          FLIGHT NUMBER
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 500 }}>
                          {data.flightNumber}
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        mb: 2,
                      }}
                    >
                      <Work sx={{ color: "#ff9800", fontSize: 20 }} />
                      <Box>
                        <Typography variant="caption" color="text.secondary">
                          BAGS
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 500 }}>
                          {data.bags}
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        mb: 2,
                      }}
                    >
                      <CalendarToday sx={{ color: "#9c27b0", fontSize: 20 }} />
                      <Box>
                        <Typography variant="caption" color="text.secondary">
                          BOOKING TYPE
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 500 }}>
                          {data.bookingType}
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                </Grid>
              </Box>

              {/* Remarks */}
              {data.remarks && (
                <>
                  <Divider sx={{ my: 3 }} />
                  <Box>
                    <Typography
                      variant="h6"
                      sx={{ fontWeight: 600, mb: 2, color: "#1976d2" }}
                    >
                      Special Remarks
                    </Typography>
                    <Box
                      sx={{
                        bgcolor: "#f8f9fa",
                        p: 2,
                        borderRadius: 1,
                        borderLeft: "4px solid #1976d2",
                      }}
                    >
                      <Typography variant="body2">{data.remarks}</Typography>
                    </Box>
                  </Box>
                </>
              )}
            </CardContent>
          </Card>
        )}

        {!data && (
          <Box sx={{ textAlign: "center", py: 8 }}>
            <Typography variant="h6" color="text.secondary">
              No booking details found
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
      <SimpleDialog
        open={openStatusDialog}
        onClose={() => setOpenStatusDialog(false)}
        title={"Change Status "}
      >
        <Box component="form" onSubmit={handleSubmit(ChangeStatus)}>
          <Grid container>
            <Grid item xs={12} sm={12}>
              <SelectField
                size={"small"}
                label={"Status : *"}
                fullWidth={true}
                options={[
                  // { id: "pending", name: "Pending" },
                  { id: "go", name: "Go/On the way" },
                  { id: "arrived", name: "Arrived at pickup location" },
                  { id: "noshow", name: "No show" },
                  { id: "collected", name: "Collected" },
                  { id: "completed", name: "Completed" },
                ]}
                selected={status}
                onSelect={(value) => {
                  setStatus(value);
                }}
                error={errors?.status?.message}
                register={register("status", {
                  required: "Please select status.",
                })}
              />
            </Grid>

            <Grid container sx={{ justifyContent: "center" }}>
              <Grid
                item
                xs={12}
                sm={12}
                sx={{
                  mt: 2,
                  display: "flex",
                  justifyContent: "space-between",
                  gap: "25px",
                }}
              >
                <PrimaryButton
                  bgcolor={"black"}
                  title="Yes,Confirm"
                  type="submit"
                />
                <PrimaryButton
                  onClick={() => {
                    setOpenStatusDialog(false);
                  }}
                  bgcolor={"#FF1F25"}
                  title="No,Cancel"
                />
              </Grid>
            </Grid>
          </Grid>
        </Box>
      </SimpleDialog>
    </>
  );
}
