import { lazy } from "react";
import DashboardIcon from "@mui/icons-material/Dashboard";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import PersonIcon from "@mui/icons-material/Person";
import DirectionsCarIcon from "@mui/icons-material/DirectionsCar";
import DateRangeIcon from '@mui/icons-material/DateRange';
import AirlineSeatReclineNormalIcon from '@mui/icons-material/AirlineSeatReclineNormal';
import PendingBookings from "../Pages/PendingBooking";

const Dashboard = lazy(() => import("../Pages/Dashboard"));
const Booking = lazy(() => import("../Pages/Bookings"));
const DeletedBookings = lazy(() => import("../Pages/DeletedBookings"));
const CancelledBooking = lazy(() => import("../Pages/CancelledBooking"));
const CompletedBooking = lazy(() => import("../Pages/CompletedBooking"));
const NoShowBookings = lazy(() => import("../Pages/NoShowBooking"));
const Home = lazy(() => import("../Pages/public/Home"));
const Vehicles = lazy(() => import("../Pages/Vehicles"));
const Drivers = lazy(() => import("../Pages/Drivers"));
const Clients = lazy(() => import("../Pages/Clients"));
const Supplier = lazy(() => import("../Pages/Suppliers"));

const Navigation = [
  {
    name: "Dashboard",
    path: "/dashboard",
    component: Dashboard,
    icon: <DashboardIcon sx={{ fontSize: "22px" }} />,
  },
  {
    name: "Bookings",
    path: "/booking",
    component: Booking,
    icon: <DateRangeIcon sx={{ fontSize: "25px" }} />,
    child:[ 
      {
        name: "Pending Bookings",
        path: "/pending-booking",
        component: PendingBookings,
        icon:<DateRangeIcon sx={{fontSize:'22px'}} />
      },
        {
      name: "No Show Bookings",
      path: "/noshow-booking",
      component: NoShowBookings,
      icon:<DateRangeIcon sx={{fontSize:'22px'}} />
    },
    {
      name: "Cancelled Bookings",
      path: "/cancelled-booking",
      component: CancelledBooking,
      icon:<DateRangeIcon sx={{fontSize:'22px'}} />
    },
    {
      name: "Completed Bookings",
      path: "/completed-booking",
      component: CompletedBooking,
      icon:<DateRangeIcon sx={{fontSize:'22px'}} />
    },

    ]
  },

  // {
  //   name: "Bookings",
  //   path: "/booking",
  //   component: Booking,
  //   icon: <DateRangeIcon sx={{ fontSize: "25px" }} />,
  // },
  {
    name: "Deleted Bookings",
    path: "/deleted-booking",
    component: DeletedBookings,
    icon: <CalendarTodayIcon sx={{ fontSize: "22px" }} />,
  },
  {
    name: "Drivers",
    path: "/drivers",
    component: Drivers,
    icon: <AirlineSeatReclineNormalIcon sx={{ fontSize: "22px" }} />,
  },
  {
    name: "Clients",
    path: "/clients",
    component: Clients,
    icon: <PersonIcon sx={{ fontSize: "22px" }} />,
  },
  {
    name: "Suplliers",
    path: "/suplliers",
    component: Supplier,
    icon: <PersonIcon sx={{ fontSize: "22px" }} />,
  },
  {
    name: "Vehicles",
    path: "/vehicles",
    component: Vehicles,
    icon: <DirectionsCarIcon sx={{ fontSize: "22px" }} />,
  },
  // {
  //   name: "Appointments",
  //   path: "/appointments",
  //   component: Appointments,
  //   icon:<CalendarMonthIcon sx={{fontSize:'22px'}} />
  // },
  // {
  //   name: "Appointment Questions",
  //   path: "/appointments-questions",
  //   component: AppointmentsQuestions,
  //   icon:<ReceiptIcon sx={{fontSize:'22px'}} />
  // },
  // {
  //   name: "Users",
  //   path: "/users",
  //   component: Users,
  //   icon:<GroupIcon sx={{fontSize:'22px'}} />
  // },
  
  // {
  //   name: "Places",
  //   path: "/places",
  //   component: Places,
  //   icon:<MapIcon sx={{fontSize:'22px'}} />
  // },
  // {
  //   name: "Events",
  //   path: "/events",
  //   component: Events,
  //   icon:<LocalActivityIcon sx={{fontSize:'22px'}} />
  // },
  // {
  //   name: "Doctors",
  //   path: "/doctors",
  //   component: Doctors,
  //   icon:<MonitorHeartIcon sx={{fontSize:'22px'}} />
  // },
  // {
  //   name: "Jobs",
  //   path: "/jobs",
  //   component: Jobs,
  //   icon:<WorkIcon sx={{fontSize:'22px'}} />
  // },
  // {
  //   name: "Blogs",
  //   path: "/blogs",
  //   component: Blogs,
  //   icon:<RateReviewIcon sx={{fontSize:'22px'}} />
  // },

  // {
  //   name: "System",
  //   path: "",
  //   component: '',
  //   icon:<DisplaySettingsIcon sx={{fontSize:'22px'}} />,
  //   child:[ {
  //     name: "Block Slots",
  //     path: "/block-slots",
  //     component: BlockSlots,
  //     icon:<DoDisturbAltIcon sx={{fontSize:'22px'}} />
  //   },
  //   {
  //     name: "FAQ's",
  //     path: "/faqs",
  //     component: Faqs,
  //     icon:<ReceiptIcon sx={{fontSize:'22px'}} />
  //   },

  //   {
  //     name: "Settings",
  //     path: "/settings",
  //     component: Settings,
  //     icon:<SettingsIcon sx={{fontSize:'22px'}} />
  //   },]
  // },
  // {
  //   name: "Chat",
  //   path: "/chat",
  //   component: ChatPage,
  //   icon:<ReceiptIcon sx={{fontSize:'22px'}} />
  // },
];
const PublicNavigation = [
  {
    name: "Home",
    path: "/home",
    component: Home,
    icon: <DashboardIcon sx={{ fontSize: "22px" }} />,
  },

  // {
  //   name: "Appointments",
  //   path: "/appointments",
  //   component: Appointments,
  //   icon:<CalendarMonthIcon sx={{fontSize:'22px'}} />
  // },
  // {
  //   name: "Appointment Questions",
  //   path: "/appointments-questions",
  //   component: AppointmentsQuestions,
  //   icon:<ReceiptIcon sx={{fontSize:'22px'}} />
  // },
  // {
  //   name: "Users",
  //   path: "/users",
  //   component: Users,
  //   icon:<GroupIcon sx={{fontSize:'22px'}} />
  // },
  // {
  //   name: "Community",
  //   path: "",
  //   component: '',
  //   icon:<LocalLibraryIcon sx={{fontSize:'22px'}} />,
  //   child:[   {
  //     name: "Topics",
  //     path: "/topics",
  //     component: Topics,
  //     icon:<LibraryBooksIcon sx={{fontSize:'22px'}} />
  //   },
  //   {
  //     name: "Posts",
  //     path: "/posts",
  //     component: Posts,
  //     icon:<ReceiptIcon sx={{fontSize:'22px'}} />
  //   },

  //   ]
  // },

  // {
  //   name: "Places",
  //   path: "/places",
  //   component: Places,
  //   icon:<MapIcon sx={{fontSize:'22px'}} />
  // },
  // {
  //   name: "Events",
  //   path: "/events",
  //   component: Events,
  //   icon:<LocalActivityIcon sx={{fontSize:'22px'}} />
  // },
  // {
  //   name: "Doctors",
  //   path: "/doctors",
  //   component: Doctors,
  //   icon:<MonitorHeartIcon sx={{fontSize:'22px'}} />
  // },
  // {
  //   name: "Jobs",
  //   path: "/jobs",
  //   component: Jobs,
  //   icon:<WorkIcon sx={{fontSize:'22px'}} />
  // },
  // {
  //   name: "Blogs",
  //   path: "/blogs",
  //   component: Blogs,
  //   icon:<RateReviewIcon sx={{fontSize:'22px'}} />
  // },

  // {
  //   name: "System",
  //   path: "",
  //   component: '',
  //   icon:<DisplaySettingsIcon sx={{fontSize:'22px'}} />,
  //   child:[ {
  //     name: "Block Slots",
  //     path: "/block-slots",
  //     component: BlockSlots,
  //     icon:<DoDisturbAltIcon sx={{fontSize:'22px'}} />
  //   },
  //   {
  //     name: "FAQ's",
  //     path: "/faqs",
  //     component: Faqs,
  //     icon:<ReceiptIcon sx={{fontSize:'22px'}} />
  //   },

  //   {
  //     name: "Settings",
  //     path: "/settings",
  //     component: Settings,
  //     icon:<SettingsIcon sx={{fontSize:'22px'}} />
  //   },]
  // },
  // {
  //   name: "Chat",
  //   path: "/chat",
  //   component: ChatPage,
  //   icon:<ReceiptIcon sx={{fontSize:'22px'}} />
  // },
];

export { Navigation, PublicNavigation };
