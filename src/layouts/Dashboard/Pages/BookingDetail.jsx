"use client";

import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Chip,
  Paper,
  Avatar,
  Stack,
  Button,
} from "@mui/material";
import { useEffect, useRef, useState } from "react";
import ApiServices from "../../../services/Apis";
import { useParams } from "react-router-dom";
import {
  Person,
  LocationOn,
  Flight,
  DirectionsCar,
  CalendarToday,
  AccessTime,
  Phone,
  Receipt,
  Luggage,
  Notes,
  Download,
} from "@mui/icons-material";
import { formatMinutesToTime } from "../../../utils";
import moment from "moment";
// import { PDFExport } from "@progress/kendo-react-pdf";
import jsPDF from "jspdf";
import { Images } from "../../../assets/images";

export default function BookingDetail() {
  const [data, setData] = useState([]);
  const { id } = useParams();
  // const pdfExportComponent = useRef(null);
  const getData = async () => {
    const obj = {
      id: id,
    };
    try {
      const data = await ApiServices.getBookingsById(obj);
      console.log(data);
      setData(data?.data?.booking);
    } catch (error) {
      console.error("Error fetching location:", error);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "confirmed":
        return "success";
      case "pending":
        return "warning";
      case "cancelled":
        return "error";
      default:
        return "default";
    }
  };

  const getVehicleCategoryColor = (category) => {
    switch (category?.toLowerCase()) {
      case "vip":
        return "primary";
      case "premium":
        return "secondary";
      case "standard":
        return "default";
      default:
        return "default";
    }
  };

  if (!data) {
    return (
      <Box sx={{ p: 3 }}>
        <Typography>Loading...</Typography>
      </Box>
    );
  }

  // const exportPDF = () => {
  //   if (pdfExportComponent.current) {
  //     pdfExportComponent.current.save()
  //   }
  // }
  const exportPDF = () => {
    if (!data) return;
  
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.width;
    let yPosition = 20;
  
    // Company Header
    const logoWidth = 30;
    const logoHeight = 30;
    const logoX = (pageWidth - logoWidth) / 2;
    const logoY = yPosition - 10;
  
    doc.addImage(Images.colorLogo, "PNG", logoX, logoY, logoWidth, logoHeight);
  
    yPosition += 15;
    doc.setTextColor(25, 118, 210);
    doc.setFontSize(16);
    doc.text("SandMartin Tourism", pageWidth / 2, yPosition, {
      align: "center",
    });
  
    yPosition += 8;
    doc.setTextColor(102, 102, 102);
    doc.setFontSize(10);
    doc.text("Premium Travel Services", pageWidth / 2, yPosition, {
      align: "center",
    });
  
    // VAT Registration Number (added)
    yPosition += 6;
    doc.setFontSize(8);
    doc.text(
      `VAT Reg No: ${'104710187600003'}`,
      pageWidth / 2,
      yPosition,
      { align: "center" }
    );
  
    // Line
    yPosition += 10;
    doc.setDrawColor(25, 118, 210);
    doc.line(20, yPosition, pageWidth - 20, yPosition);
  
    // Booking Header
    yPosition += 15;
    doc.setFillColor(245, 245, 245);
    doc.rect(20, yPosition - 5, pageWidth - 40, 20, "F");
  
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(14);
    doc.text("Booking Details", 25, yPosition + 5);
  
    doc.setFontSize(10);
    doc.text(`Reference: ${data.bookingReference}`, 25, yPosition + 12);
  
    // Status and Invoice
    const statusColor =
      data.status?.toLowerCase() === "confirmed"
        ? [76, 175, 80]
        : data.status?.toLowerCase() === "pending"
        ? [255, 152, 0]
        : [244, 67, 54];
  
    doc.setTextColor(...statusColor);
    doc.text(data.status?.toUpperCase() || "", pageWidth - 25, yPosition + 5, {
      align: "right",
    });
  
    doc.setTextColor(102, 102, 102);
    doc.setFontSize(8);
    doc.text(
      `Invoice: #${data.invoice_number}`,
      pageWidth - 25,
      yPosition + 12,
      { align: "right" }
    );
  
    // Client Information Section
    yPosition += 20;
    doc.setDrawColor(224, 224, 224);
    doc.rect(20, yPosition, (pageWidth - 50) / 2, 35);
  
    doc.setTextColor(25, 118, 210);
    doc.setFontSize(10);
    doc.text("Client Information", 25, yPosition + 8);
  
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(8);
    doc.text(
      `Client: ${data?.client_id ? data?.client_id?.name : data.clientName}`,
      25,
      yPosition + 16
    );
    doc.text(`Passenger: ${data.passengerName}`, 25, yPosition + 22);
    doc.text(`Phone: ${data.passengerContact}`, 25, yPosition + 28);
  
    // Booking Information Section
    const rightColumnX = 20 + (pageWidth - 50) / 2 + 10;
  
    doc.rect(rightColumnX, yPosition, (pageWidth - 50) / 2, 60);
  
    doc.setTextColor(25, 118, 210);
    doc.setFontSize(10);
    doc.text("Booking Information", rightColumnX + 5, yPosition + 8);
  
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(8);
    doc.text(
      `Booking Date: ${moment.utc(data?.date).format("DD-MM-YYYY")}`,
      rightColumnX + 5,
      yPosition + 16
    );
    doc.text(
      `Booking Type: ${data.bookingType?.replace("_", " ")}`,
      rightColumnX + 5,
      yPosition + 24
    );
    doc.text(
      `Currency: ${data.currency ? data.currency : "-"}`,
      rightColumnX + 5,
      yPosition + 32
    );
    doc.text(
      `Pickup Time: ${formatMinutesToTime(data.pickUpTime)}`,
      rightColumnX + 5,
      yPosition + 40
    );
    doc.text(
      `Amount: ${data?.price ? data?.price : "0"}`,
      rightColumnX + 5,
      yPosition + 48
    );
  
    // VAT Included note (added)
    doc.setFontSize(7);
    doc.setTextColor(102, 102, 102);
    doc.text(
      "5% VAT included in total amount",
      rightColumnX + 5,
      yPosition + 53
    );
  
    doc.setFontSize(8);
    doc.setTextColor(0, 0, 0);
    doc.text(
      `Payment Type: ${data?.payment_type ? data?.payment_type : "-"}`,
      rightColumnX + 5,
      yPosition + 56
    );
  
    // Trip Details Section
    yPosition += 65;
    doc.setFillColor(249, 249, 249);
    doc.rect(20, yPosition, pageWidth - 40, 40, "F");
    doc.rect(20, yPosition, pageWidth - 40, 40);
  
    doc.setTextColor(25, 118, 210);
    doc.setFontSize(10);
    doc.text("Trip Details", 25, yPosition + 8);
  
    doc.setTextColor(102, 102, 102);
    doc.setFontSize(7);
    doc.text("PICKUP LOCATION:", 25, yPosition + 14);
  
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(8);
    const pickupText = doc.splitTextToSize(
      data.pickUpLocation,
      pageWidth - 50
    );
    doc.text(pickupText, 25, yPosition + 20);
  
    doc.setTextColor(102, 102, 102);
    doc.setFontSize(7);
    doc.text("DROP-OFF LOCATION:", 25, yPosition + 28);
  
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(8);
    const dropOffText = doc.splitTextToSize(
      data.dropOffLocation,
      pageWidth - 50
    );
    doc.text(dropOffText, 25, yPosition + 34);
  
    // Passengers & Service Details
    yPosition += 45;
    doc.rect(20, yPosition, (pageWidth - 50) / 2, 45);
    doc.rect(rightColumnX, yPosition, (pageWidth - 50) / 2, 45);
  
    doc.setTextColor(25, 118, 210);
    doc.setFontSize(10);
    doc.text("Passengers", 25, yPosition + 8);
  
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(12);
    doc.text(`${data.passengerQty?.adult || 0}`, 35, yPosition + 18, {
      align: "center",
    });
    doc.text(`${data.passengerQty?.child || 0}`, 65, yPosition + 18, {
      align: "center",
    });
    doc.text(`${data.passengerQty?.infant || 0}`, 35, yPosition + 32, {
      align: "center",
    });
    doc.text(`${data.passengerQty?.booster || 0}`, 65, yPosition + 32, {
      align: "center",
    });
  
    doc.setFontSize(7);
    doc.text("Adults", 35, yPosition + 23, { align: "center" });
    doc.text("Children", 65, yPosition + 23, { align: "center" });
    doc.text("Infants", 35, yPosition + 37, { align: "center" });
    doc.text("Booster", 65, yPosition + 37, { align: "center" });
  
    doc.setTextColor(25, 118, 210);
    doc.setFontSize(10);
    doc.text("Service Details", rightColumnX + 5, yPosition + 8);
  
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(8);
    doc.text(
      `Vehicle: ${data.vehicleCategory}`,
      rightColumnX + 5,
      yPosition + 16
    );
    doc.text(`Flight: ${data.flightNumber}`, rightColumnX + 5, yPosition + 22);
    doc.text(`Bags: ${data.bags}`, rightColumnX + 5, yPosition + 28);
  
    // Remarks
    if (data.remarks) {
      yPosition += 50;
      doc.setFillColor(249, 249, 249);
      doc.roundedRect(20, yPosition, pageWidth - 40, 20, 2, 2, "F");
  
      doc.setTextColor(25, 118, 210);
      doc.setFontSize(10);
      doc.text("Remarks", 25, yPosition + 8);
  
      doc.setTextColor(0, 0, 0);
      doc.setFontSize(8);
      doc.text(data.remarks, 25, yPosition + 15);
    }
  
    // Save
    doc.save(`booking-${data.bookingReference}.pdf`);
  };
  

  return (
    <Box sx={{ mx: "auto" }}>
      <Box sx={{ mb: 3, display: "flex", justifyContent: "flex-end" }}>
        <Button
          variant="contained"
          startIcon={<Download />}
          onClick={exportPDF}
          sx={{
            bgcolor: "#191d31",
            "&:hover": { bgcolor: "#191d31" },
            borderRadius: 2,
            px: 3,
            py: 1,
          }}
        >
          Download PDF
        </Button>
      </Box>
      <Paper elevation={2} sx={{ p: 3, mb: 3, borderRadius: 2 }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 2,
          }}
        >
          <Box>
            <Typography variant="h4" fontWeight="bold" gutterBottom>
              Booking Details
            </Typography>
            <Typography variant="h6" sx={{ opacity: 0.9 }}>
              Reference: {data.bookingReference}
            </Typography>
          </Box>
          <Box sx={{ textAlign: "right" }}>
            <Chip
              label={data.status?.toUpperCase()}
              color={getStatusColor(data.status)}
              size="large"
              sx={{ mb: 1, fontWeight: "bold" }}
            />
            <Typography variant="body2" sx={{ opacity: 0.9 }}>
              Invoice: #{data.invoice_number}
            </Typography>
          </Box>
        </Box>
      </Paper>

      <Grid container spacing={3}>
        {/* Client Information */}
        <Grid item xs={12} md={6}>
          <Card elevation={3} sx={{ borderRadius: 2 }}>
            <CardContent>
              <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                <Avatar sx={{ bgcolor: "primary.main", mr: 2 }}>
                  <Person />
                </Avatar>
                <Typography variant="h6" fontWeight="bold">
                  Client Information
                </Typography>
              </Box>
              <Stack spacing={2}>
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Client Name
                  </Typography>
                  <Typography variant="body1" fontWeight="medium">
                    {data?.client_id? data?.client_id?.name :data.clientName}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Passenger Name
                  </Typography>
                  <Typography variant="body1" fontWeight="medium">
                    {data.passengerName}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Phone Number
                  </Typography>
                  <Typography variant="body1" fontWeight="medium">
                    {data.passengerContact}
                  </Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        {/* Booking Information */}
        <Grid item xs={12} md={6}>
          <Card elevation={3} sx={{ borderRadius: 2 }}>
            <CardContent>
              <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                <Avatar sx={{ bgcolor: "secondary.main", mr: 2 }}>
                  <Receipt />
                </Avatar>
                <Typography variant="h6" fontWeight="bold">
                  Booking Information
                </Typography>
              </Box>
              <Grid
                container
                spacing={2}
                justifyContent={"space-between"}
                px={2}
                pt={2}
              >
                {/* Left Side */}
                <Grid size={{ xs: 6 }}>
                  <Stack spacing={2}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <CalendarToday fontSize="small" color="action" />
                      <Box>
                        <Typography variant="body2" color="text.secondary">
                          Booking Date
                        </Typography>
                        <Typography variant="body1" fontWeight="medium">
                          {moment.utc(data.date).format("DD-MM-YYYY")}
                        
                        </Typography>
                      </Box>
                    </Box>

                    <Box>
                      <Typography variant="body2" color="text.secondary">
                        Booking Type
                      </Typography>
                      <Chip
                        label={data.bookingType
                          ?.replace("_", " ")
                          .toUpperCase()}
                        variant="outlined"
                        size="small"
                      />
                    </Box>

                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <AccessTime fontSize="small" color="action" />
                      <Box>
                        <Typography variant="body2" color="text.secondary">
                          Pickup Time
                        </Typography>
                        <Typography variant="body1" fontWeight="medium">
                          {formatMinutesToTime(data.pickUpTime)}
                        </Typography>
                      </Box>
                    </Box>
                  </Stack>
                </Grid>

                {/* Right Side */}
                <Grid size={{ xs: 6 }}>
                  <Stack spacing={2}>
                    {/* <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <CalendarToday fontSize="small" color="action" />
                      <Box>
                        <Typography variant="body2" color="text.secondary">
                          Pickup Date
                        </Typography>
                        <Typography variant="body1" fontWeight="medium">
                          {data.pickup_date
                            ? moment(data.pickup_date).format("DD-MM-YYYY")
                            : "-"}
                        </Typography>
                      </Box>
                    </Box> */}
                   

                    <Box>
                      <Typography variant="body2" color="text.secondary">
                        Payment Type
                      </Typography>
                      <Typography variant="body1" fontWeight="medium">
                        {data?.payment_type || "-"}
                      </Typography>
                    </Box>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                     
                     <Box>
                       <Typography variant="body2" color="text.secondary">
                         Currency
                       </Typography>
                       <Typography variant="body1" fontWeight="medium">
                         {data.currency
                           ? data.currency
                           : "-"}
                       </Typography>
                     </Box>
                   </Box>

                    <Box>
                      <Typography variant="body2" color="text.secondary">
                        Price
                      </Typography>
                      <Typography variant="body1" fontWeight="medium">
                        {data?.price || "-"}
                      </Typography>
                    </Box>
                  </Stack>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Trip Details */}
        <Grid item xs={12}>
          <Card elevation={3} sx={{ borderRadius: 2 }}>
            <CardContent>
              <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
                <Avatar sx={{ bgcolor: "success.main", mr: 2 }}>
                  <LocationOn />
                </Avatar>
                <Typography variant="h6" fontWeight="bold">
                  Trip Details
                </Typography>
              </Box>
              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <Paper
                    variant="outlined"
                    sx={{ p: 2, bgcolor: "success.50" }}
                  >
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      gutterBottom
                    >
                      PICKUP LOCATION
                    </Typography>
                    <Typography
                      variant="h6"
                      fontWeight="bold"
                      color="success.main"
                    >
                      {data.pickUpLocation}
                    </Typography>
                  </Paper>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Paper variant="outlined" sx={{ p: 2, bgcolor: "error.50" }}>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      gutterBottom
                    >
                      DROP-OFF LOCATION
                    </Typography>
                    <Typography
                      variant="h6"
                      fontWeight="bold"
                      color="error.main"
                    >
                      {data.dropOffLocation}
                    </Typography>
                  </Paper>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Passenger Details */}
        <Grid item xs={12} md={6}>
          <Card elevation={3} sx={{ borderRadius: 2 }}>
            <CardContent>
              <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                <Avatar sx={{ bgcolor: "info.main", mr: 2 }}>
                  <Person />
                </Avatar>
                <Typography variant="h6" fontWeight="bold">
                  Passenger Details
                </Typography>
              </Box>
              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <Box
                    sx={{
                      textAlign: "center",
                      p: 1,
                      bgcolor: "grey.50",
                      borderRadius: 1,
                    }}
                  >
                    <Typography
                      variant="h4"
                      fontWeight="bold"
                      color="primary.main"
                    >
                      {data.passengerQty?.adult || 0}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Adults
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={6}>
                  <Box
                    sx={{
                      textAlign: "center",
                      p: 1,
                      bgcolor: "grey.50",
                      borderRadius: 1,
                    }}
                  >
                    <Typography
                      variant="h4"
                      fontWeight="bold"
                      color="secondary.main"
                    >
                      {data.passengerQty?.child || 0}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Children
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={6}>
                  <Box
                    sx={{
                      textAlign: "center",
                      p: 1,
                      bgcolor: "grey.50",
                      borderRadius: 1,
                    }}
                  >
                    <Typography
                      variant="h4"
                      fontWeight="bold"
                      color="warning.main"
                    >
                      {data.passengerQty?.booster || 0}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Booster Seats
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={6}>
                  <Box
                    sx={{
                      textAlign: "center",
                      p: 1,
                      bgcolor: "grey.50",
                      borderRadius: 1,
                    }}
                  >
                    <Typography
                      variant="h4"
                      fontWeight="bold"
                      color="success.main"
                    >
                      {data.passengerQty?.infant || 0}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Infants
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Service Details */}
        <Grid item xs={12} md={6}>
          <Card elevation={3} sx={{ borderRadius: 2 }}>
            <CardContent>
              <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                <Avatar sx={{ bgcolor: "warning.main", mr: 2 }}>
                  <DirectionsCar />
                </Avatar>
                <Typography variant="h6" fontWeight="bold">
                  Service Details
                </Typography>
              </Box>
              <Stack spacing={2}>
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Vehicle Category
                  </Typography>
                  <Chip
                    label={data.vehicleCategory?.toUpperCase()}
                    color={getVehicleCategoryColor(data.vehicleCategory)}
                    sx={{ fontWeight: "bold" }}
                  />
                </Box>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <Flight fontSize="small" color="action" />
                  <Box>
                    <Typography variant="body2" color="text.secondary">
                      Flight Number
                    </Typography>
                    <Typography variant="body1" fontWeight="medium">
                      {data.flightNumber}
                    </Typography>
                  </Box>
                </Box>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <Luggage fontSize="small" color="action" />
                  <Box>
                    <Typography variant="body2" color="text.secondary">
                      Number of Bags
                    </Typography>
                    <Typography variant="body1" fontWeight="medium">
                      {data.bags}
                    </Typography>
                  </Box>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        {/* Remarks */}
        {data.remarks && (
          <Grid item xs={12}>
            <Card elevation={3} sx={{ borderRadius: 2 }}>
              <CardContent>
                <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                  <Avatar sx={{ bgcolor: "grey.600", mr: 2 }}>
                    <Notes />
                  </Avatar>
                  <Typography variant="h6" fontWeight="bold">
                    Remarks
                  </Typography>
                </Box>
                <Paper variant="outlined" sx={{ p: 2, bgcolor: "grey.50" }}>
                  <Typography variant="body1">{data.remarks}</Typography>
                </Paper>
              </CardContent>
            </Card>
          </Grid>
        )}

        {/* Timestamps */}
        <Grid item xs={12}>
          <Card elevation={1} sx={{ bgcolor: "grey.50", borderRadius: 2 }}>
            <CardContent>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                Booking Timeline
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <Typography variant="body2" color="text.secondary">
                    Created At
                  </Typography>
                  <Typography variant="body1">
                    {new Date(data.createdAt).toLocaleString()}
                  </Typography>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Typography variant="body2" color="text.secondary">
                    Last Updated
                  </Typography>
                  <Typography variant="body1">
                    {new Date(data.updatedAt).toLocaleString()}
                  </Typography>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* pdf  */}
      {/* <PDFExport
        ref={pdfExportComponent}
        fileName={`booking-${data.bookingReference}.pdf`}
        paperSize="A4"
        margin="0.5cm"
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            mb: 2,
            pb: 1,
            borderBottom: "1px solid #1976d2",
          }}
        >
          <Box sx={{ textAlign: "center" }}>
            <Box
              sx={{
                width: 50,
                height: 50,
                bgcolor: "#1976d2",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                mx: "auto",
                mb: 1,
              }}
            >
              <Typography variant="h6" sx={{ color: "white", fontWeight: "bold", fontSize: "16px" }}>
                SM
              </Typography>
            </Box>
            <Typography variant="h5" sx={{ fontWeight: "bold", color: "#1976d2", mb: 0.5, fontSize: "18px" }}>
              SandMartin Tourism
            </Typography>
            <Typography variant="body2" sx={{ color: "#666", fontSize: "12px" }}>
              Premium Travel Services
            </Typography>
          </Box>
        </Box>

        <Box sx={{ mb: 2, p: 2, bgcolor: "#f5f5f5", borderRadius: 1 }}>
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Box>
              <Typography variant="h6" fontWeight="bold" sx={{ fontSize: "16px", mb: 0.5 }}>
                Booking Details
              </Typography>
              <Typography variant="body2" sx={{ fontSize: "12px" }}>
                Reference: {data.bookingReference}
              </Typography>
            </Box>
            <Box sx={{ textAlign: "right" }}>
              <Typography
                variant="body2"
                sx={{
                  fontSize: "12px",
                  fontWeight: "bold",
                  color:
                    getStatusColor(data.status) === "success"
                      ? "#4caf50"
                      : getStatusColor(data.status) === "warning"
                        ? "#ff9800"
                        : "#f44336",
                }}
              >
                {data.status?.toUpperCase()}
              </Typography>
              <Typography variant="caption" sx={{ fontSize: "10px" }}>
                Invoice: #{data.invoice_number}
              </Typography>
            </Box>
          </Box>
        </Box>

        <Grid container spacing={1.5}>
          <Grid item xs={6}>
            <Box sx={{ p: 1.5, border: "1px solid #e0e0e0", borderRadius: 1 }}>
              <Typography variant="subtitle2" fontWeight="bold" sx={{ fontSize: "12px", mb: 1, color: "#1976d2" }}>
                Client Information
              </Typography>
              <Box sx={{ fontSize: "10px", lineHeight: 1.4 }}>
                <Typography variant="caption" display="block">
                  <strong>Client:</strong> {data.clientName}
                </Typography>
                <Typography variant="caption" display="block">
                  <strong>Passenger:</strong> {data.passengerName}
                </Typography>
                <Typography variant="caption" display="block">
                  <strong>Phone:</strong> {data.passengerContact}
                </Typography>
              </Box>
            </Box>
          </Grid>

          <Grid item xs={6}>
            <Box sx={{ p: 1.5, border: "1px solid #e0e0e0", borderRadius: 1 }}>
              <Typography variant="subtitle2" fontWeight="bold" sx={{ fontSize: "12px", mb: 1, color: "#1976d2" }}>
                Booking Information
              </Typography>
              <Box sx={{ fontSize: "10px", lineHeight: 1.4 }}>
                <Typography variant="caption" display="block">
                  <strong>Booking Date:</strong> {moment(data.date).format("DD-MM-YYYY")}
                </Typography>
                <Typography variant="caption" display="block">
                  <strong>Booking Type:</strong> {data.bookingType?.replace("_", " ")}
                </Typography>
                <Typography variant="caption" display="block">
                  <strong>PickUp Date:</strong> {moment(data.pickup_date).format("DD-MM-YYYY")}
                </Typography>
                <Typography variant="caption" display="block">
                  <strong>Pickup Time:</strong> {formatMinutesToTime(data.pickUpTime)}
                </Typography>
                
              </Box>
            </Box>
          </Grid>
          <Grid item xs={6}>
            <Box sx={{ p: 1.5, border: "1px solid #e0e0e0", borderRadius: 1 }}>
              <Typography variant="subtitle2" fontWeight="bold" sx={{ fontSize: "12px", mb: 1, color: "#1976d2" }}>
                Payment Information
              </Typography>
              <Box sx={{ fontSize: "10px", lineHeight: 1.4 }}>
                
                <Typography variant="caption" display="block">
                  <strong>Price:</strong> {data?.price || "0"}
                </Typography>
                <Typography variant="caption" display="block">
                  <strong>Payment Type:</strong> {data?.payment_type || "-"}
                </Typography>
              </Box>
            </Box>
          </Grid>

          <Grid item xs={12}>
            <Box sx={{ p: 1.5, border: "1px solid #e0e0e0", borderRadius: 1, bgcolor: "#f9f9f9" }}>
              <Typography variant="subtitle2" fontWeight="bold" sx={{ fontSize: "12px", mb: 1, color: "#1976d2" }}>
                Trip Details
              </Typography>
              <Grid container spacing={1}>
                <Grid item xs={6}>
                  <Typography variant="caption" sx={{ fontSize: "10px", color: "#666" }}>
                    PICKUP LOCATION
                  </Typography>
                  <Typography variant="body2" sx={{ fontSize: "11px", fontWeight: "bold" }}>
                    {data.pickUpLocation}
                  </Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="caption" sx={{ fontSize: "10px", color: "#666" }}>
                    DROP-OFF LOCATION
                  </Typography>
                  <Typography variant="body2" sx={{ fontSize: "11px", fontWeight: "bold" }}>
                    {data.dropOffLocation}
                  </Typography>
                </Grid>
              </Grid>
            </Box>
          </Grid>

          <Grid item xs={6}>
            <Box sx={{ p: 1.5, border: "1px solid #e0e0e0", borderRadius: 1 }}>
              <Typography variant="subtitle2" fontWeight="bold" sx={{ fontSize: "12px", mb: 1, color: "#1976d2" }}>
                Passengers
              </Typography>
              <Grid container spacing={0.5}>
                <Grid item xs={6}>
                  <Box sx={{ textAlign: "center", fontSize: "10px" }}>
                    <Typography variant="body2" fontWeight="bold" sx={{ fontSize: "14px" }}>
                      {data.passengerQty?.adult || 0}
                    </Typography>
                    <Typography variant="caption">Adults</Typography>
                  </Box>
                </Grid>
                <Grid item xs={6}>
                  <Box sx={{ textAlign: "center", fontSize: "10px" }}>
                    <Typography variant="body2" fontWeight="bold" sx={{ fontSize: "14px" }}>
                      {data.passengerQty?.child || 0}
                    </Typography>
                    <Typography variant="caption">Children</Typography>
                  </Box>
                </Grid>
                <Grid item xs={6}>
                  <Box sx={{ textAlign: "center", fontSize: "10px" }}>
                    <Typography variant="body2" fontWeight="bold" sx={{ fontSize: "14px" }}>
                      {data.passengerQty?.infant || 0}
                    </Typography>
                    <Typography variant="caption">Infants</Typography>
                  </Box>
                </Grid>
                <Grid item xs={6}>
                  <Box sx={{ textAlign: "center", fontSize: "10px" }}>
                    <Typography variant="body2" fontWeight="bold" sx={{ fontSize: "14px" }}>
                      {data.passengerQty?.booster || 0}
                    </Typography>
                    <Typography variant="caption">Booster</Typography>
                  </Box>
                </Grid>
              </Grid>
            </Box>
          </Grid>

          <Grid item xs={6}>
            <Box sx={{ p: 1.5, border: "1px solid #e0e0e0", borderRadius: 1 }}>
              <Typography variant="subtitle2" fontWeight="bold" sx={{ fontSize: "12px", mb: 1, color: "#1976d2" }}>
                Service Details
              </Typography>
              <Box sx={{ fontSize: "10px", lineHeight: 1.4 }}>
                <Typography variant="caption" display="block">
                  <strong>Vehicle:</strong> {data.vehicleCategory}
                </Typography>
                <Typography variant="caption" display="block">
                  <strong>Flight:</strong> {data.flightNumber}
                </Typography>
                <Typography variant="caption" display="block">
                  <strong>Bags:</strong> {data.bags}
                </Typography>
              </Box>
            </Box>
          </Grid>

          {data.remarks && (
            <Grid item xs={12}>
              <Box sx={{ p: 1.5, border: "1px solid #e0e0e0", borderRadius: 1, bgcolor: "#f9f9f9" }}>
                <Typography variant="subtitle2" fontWeight="bold" sx={{ fontSize: "12px", mb: 0.5, color: "#1976d2" }}>
                  Remarks
                </Typography>
                <Typography variant="caption" sx={{ fontSize: "10px" }}>
                  {data.remarks}
                </Typography>
              </Box>
            </Grid>
          )}
        </Grid>

      
      </PDFExport> */}
    </Box>
  );
}
