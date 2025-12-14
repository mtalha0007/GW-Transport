"use client";

import { useEffect, useState } from "react";
import { Box, Typography, Grid, Card, CardContent } from "@mui/material";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
} from "recharts";
import ApiServices from "../../../services/Apis";
import GroupIcon from "@mui/icons-material/Group";
import DirectionsCarIcon from "@mui/icons-material/DirectionsCar";
import LocalTaxiIcon from "@mui/icons-material/LocalTaxi";
import EventNoteIcon from "@mui/icons-material/EventNote";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";

import HourglassEmptyIcon from "@mui/icons-material/HourglassEmpty";
import DirectionsRunIcon from "@mui/icons-material/DirectionsRun";
import RoomIcon from "@mui/icons-material/Room";
import BlockIcon from "@mui/icons-material/Block";
import ShoppingBasketIcon from "@mui/icons-material/ShoppingBasket";
import TaskAltIcon from "@mui/icons-material/TaskAlt";
import CancelIcon from "@mui/icons-material/Cancel";

export default function Dashboard() {
  const [data, setData] = useState([]);

  const getData = async () => {
    try {
      const data = await ApiServices.getStats();
      console.log(data);
      setData(data);
    } catch (error) {
      console.error("Error fetching location:", error);
    }
  };

  useEffect(() => {
    getData();
  }, []);
  const destinationData = [
    { name: "Total Bookings", value: data?.totalBookings, color: "#388e3c" },
    { name: "Total Pending Bookings", value:data?.bookingStatusCounts?.["Pending"],color: "#fbc02d" },
   
    { name: "Total Completed Bookings", value: data?.bookingStatusCounts?.Completed, color: "#0288d1" },
    { name: "Total Deleted Bookings", value: data?.totalDeletedBookings, color: "#d32f2f" },
  ];
  const monthNames = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
  ];
  
  // Generate from API dynamically (instead of hardcoding months)
  let revenueData = data?.monthlyStats?.map((m) => {
    const [year, month] = m.month.split("-"); // "2025-08" -> ["2025", "08"]
    return {
      month: `${monthNames[parseInt(month, 10) - 1]} ${year}`, // "Aug 2025"
      bookings: m.count,
    };
  });
  

  const statsCards = [
  {
    name: "Total Drivers",
    total: data?.totalUsers,
    icon: GroupIcon,
    color: "#1976d2",
    trend: "+12%",
  },
  {
    name: "Total Vehicles",
    total: data?.totalVehicles,
    icon: DirectionsCarIcon,
    color: "#1976d2",
    trend: "+12%",
  },
  {
    name: "Total Bookings",
    total: data?.totalBookings,
    icon: EventNoteIcon,
    color: "#388e3c",
    trend: "+8%",
  },

  {
    name: "Total Deleted Bookings",
    total: data?.totalDeletedBookings,
    icon: DeleteForeverIcon,
    color: "#d32f2f",
    trend: "-5%",
  },

  // ---- Booking Status Counts ----
  {
    name: "Total Pending Bookings",
    total: data?.bookingStatusCounts?.["Pending"],
    icon: HourglassEmptyIcon,
    color: "#fbc02d",
    trend: "",
  },
  {
    name: "Total On the Way Bookings",
    total: data?.bookingStatusCounts?.["Go/On the way"],
    icon: DirectionsRunIcon,
    color: "#0288d1",
    trend: "",
  },
  {
    name: "Total Arrived at Pickup Bookings",
    total: data?.bookingStatusCounts?.["Arrived at pickup location"],
    icon: RoomIcon,
    color: "#7b1fa2",
    trend: "",
  },
  {
    name: "Total No Show Bookings",
    total: data?.bookingStatusCounts?.["No show"],
    icon: BlockIcon,
    color: "#ef5350",
    trend: "",
  },
  {
    name: "Total Collected Bookings",
    total: data?.bookingStatusCounts?.["Collected"],
    icon: ShoppingBasketIcon,
    color: "#6d4c41",
    trend: "",
  },
  {
    name: "Total Completed Bookings",
    total: data?.bookingStatusCounts?.["Completed"],
    icon: TaskAltIcon,
    color: "#2e7d32",
    trend: "",
  },
  {
    name: "Total Cancelled Bookings",
    total: data?.bookingStatusCounts?.["Cancelled"],
    icon: CancelIcon,
    color: "#c62828",
    trend: "",
  },
];


  return (
    <Box sx={{ minHeight: "100vh", p: 3 }}>
      <Box sx={{ maxWidth: "1400px", mx: "auto" }}>
        <Box sx={{ mb: 4 }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 2,
            }}
          >
            <Box>
              <Typography
                variant="h4"
                sx={{
                  fontWeight: 700,
                  color: "#1a1a1a",
                  mb: 1,
                }}
              >
                Welcome to  Dashboard
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Manage your drivers and bookings efficiently
              </Typography>
            </Box>
          </Box>
        </Box>

        <Grid container spacing={3} sx={{ mb: 4 }}>
          {statsCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <Card
                  sx={{
                    height: "100%",
                    
                    background: `linear-gradient(135deg, ${card.color}15 0%, ${card.color}05 100%)`,
                    border: `1px solid ${card.color}20`,
                    transition:
                      "transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out",
                    borderRadius: "12px",
                    "&:hover": {
                      transform: "translateY(-4px)",
                      boxShadow: "0 8px 25px rgba(0,0,0,0.1)",
                    },
                  }}
                >
                  <CardContent sx={{pb:"0 !important"}}>
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                        mb: 2,
                      }}
                    >
                      <Box
                        sx={{
                          p: 1.5,
                          borderRadius: 2,
                          backgroundColor: card.color,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <Icon sx={{ color: "white", fontSize: 24 }} />
                      </Box>
                    </Box>
                    <Typography
                      variant="h4"
                      sx={{ fontWeight: 700, color: "#1a1a1a", mb: 1 }}
                    >
                      {card.total}
                    </Typography>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ mb: 2 }}
                    >
                      {card.name}
                    </Typography>
                    {/* <Divider sx={{ mb: 2 }} />
                    <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                      <Box>
                        <Typography variant="caption" color="text.secondary">
                          This Month
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {card.thisMonth}
                        </Typography>
                      </Box>
                      <Box sx={{ textAlign: "right" }}>
                        <Typography variant="caption" color="text.secondary">
                          Last Month
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {card.lastMonth}
                        </Typography>
                      </Box>
                    </Box> */}
                  </CardContent>
                </Card>
              </Grid>
            );
          })}
        </Grid>

        <Grid container spacing={3} sx={{ mb: 4 }}>
          {/* Revenue Chart */}
          <Grid item xs={12} lg={8}>
            <Card sx={{ height: "100%", borderRadius: "12px" }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                  Bookings Trend
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mb: 3 }}
                >
                  Monthly performance overview
                </Typography>
                <Box sx={{ height: 350 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                      data={revenueData}
                      margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis dataKey="month" stroke="#666" />
                      <YAxis stroke="#666" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "white",
                          border: "1px solid #e0e0e0",
                          borderRadius: "8px",
                          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                        }}
                      />
                      <Area
                        type="monotone"
                        dataKey="bookings"
                        stroke="#1976d2"
                        fill="#1976d2"
                        fillOpacity={0.1}
                        strokeWidth={3}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* Popular Destinations */}
          <Grid item xs={12} lg={4}>
            <Card sx={{ height: "100%", borderRadius: "12px" }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                  Overview
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mb: 3 }}
                >
                  Overall statistics of bookings
                </Typography>
                <Box sx={{ height: 250, mb: 2 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={destinationData}
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {destinationData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </Box>
                <Box sx={{ mt: 2 }}>
                  {destinationData.map((item, index) => (
                    <Box
                      key={index}
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        mb: 1,
                      }}
                    >
                      <Box
                        sx={{ display: "flex", alignItems: "center", gap: 1 }}
                      >
                        <Box
                          sx={{
                            width: 12,
                            height: 12,
                            borderRadius: "50%",
                            backgroundColor: item.color,
                          }}
                        />
                        <Typography variant="body2" color="text.secondary">
                          {item.name}
                        </Typography>
                      </Box>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {item.value}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}
