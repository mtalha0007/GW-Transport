import { lazy } from "react";
import DashboardIcon from "@mui/icons-material/Dashboard";
import BookingsList from "../Pages/public/BookingsList";
import BookingDetail from "../Pages/public/BookingDetail";


const Home = lazy(() => import("../Pages/public/Home"));


const publicRoutes = [
  {
    name: "Dashboard",
    path: "/home",
    component: Home,
    icon: <DashboardIcon sx={{ fontSize: "22px" }} />,
  },
  {
    name: "Pending Booking",
    path: "/bookings-list",
    component: BookingsList,
    icon: <DashboardIcon sx={{ fontSize: "22px" }} />,
  },
  {
    name: " Booking Detail",
    path: "/booking-detail/:id",
    component: BookingDetail,
    icon: <DashboardIcon sx={{ fontSize: "22px" }} />,
  },
 
];

export default publicRoutes;
