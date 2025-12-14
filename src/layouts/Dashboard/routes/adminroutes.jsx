import { lazy } from "react";
import DashboardIcon from "@mui/icons-material/Dashboard";
import ReceiptIcon from "@mui/icons-material/Receipt";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import PersonIcon from "@mui/icons-material/Person";
import DateRangeIcon from '@mui/icons-material/DateRange';
import AirlineSeatReclineNormalIcon from '@mui/icons-material/AirlineSeatReclineNormal';



const Dashboard = lazy(() => import("../Pages/Dashboard"));
const Profile = lazy(() => import("../Pages/Profile"));

const Booking = lazy(() => import("../Pages/Bookings"));
const NoShowBooking = lazy(() => import("../Pages/NoShowBooking"));
const CancelledBooking = lazy(() => import("../Pages/CancelledBooking"));
const CompletedBooking = lazy(() => import("../Pages/CompletedBooking"));
const PendingBookings = lazy(() => import("../Pages/PendingBooking"));

const DeletedBooking = lazy(() => import("../Pages/DeletedBookings"));
const CreateBooking = lazy(() => import("../Pages/CreateBooking"));
const Drivers = lazy(() => import("../Pages/Drivers"));
const ClientUpdate = lazy(() => import("../Pages/ClientUpdate"));
const Clients = lazy(() => import("../Pages/Clients"));
const CreateClients = lazy(() => import("../Pages/CreateClients"));
const CreateDriver = lazy(() => import("../Pages/CreateDrivers"));
const UpdateDriver = lazy(() => import("../Pages/UpdateDriver"));
const DriverDetail = lazy(() => import("../Pages/DriverDetail"));
const BookingDetail = lazy(() => import("../Pages/BookingDetail"));
const UpdateBooking = lazy(() => import("../Pages/UpdateBooking"));
const Vehicles = lazy(() => import("../Pages/Vehicles"));
const CreateVehicle = lazy(() => import("../Pages/CreateVehicle"));
const VehicleDetail = lazy(() => import("../Pages/VehicleDetail"));
const UpdateVehicle = lazy(() => import("../Pages/VehicleUpdate"));
const Supplier = lazy(() => import("../Pages/Suppliers"));
const CreateSupplier = lazy(() => import("../Pages/CreateSupplier"));
const UpdateSupplier = lazy(() => import("../Pages/SupplierUpdate"));

const adminRoutes = [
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
    icon: <DateRangeIcon sx={{ fontSize: "22px" }} />,
  },
  {
    name: "No Show Bookings",
    path: "/noshow-booking",
    component: NoShowBooking,
    icon: <DateRangeIcon sx={{ fontSize: "22px" }} />,
  },
  {
    name: "Cancelled Bookings",
    path: "/cancelled-booking",
    component: CancelledBooking,
    icon: <DateRangeIcon sx={{ fontSize: "22px" }} />,
  },
  {
    name: "Pending Bookings",
    path: "/pending-booking",
    component: PendingBookings,
    icon: <DateRangeIcon sx={{ fontSize: "22px" }} />,
  },
  {
    name: "Completed Bookings",
    path: "/completed-booking",
    component: CompletedBooking,
    icon: <DateRangeIcon sx={{ fontSize: "22px" }} />,
  },
  {
    name: "Deleted Bookings",
    path: "/deleted-booking",
    component: DeletedBooking,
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
    name: "Create Booking",
    path: "/create-booking",
    component: CreateBooking,
    icon: <ReceiptIcon sx={{ fontSize: "22px" }} />,
  },
  {
    name: "Create Driver",
    path: "/create-driver",
    component: CreateDriver,
    icon: <ReceiptIcon sx={{ fontSize: "22px" }} />,
  },
  {
    name: "Create Client",
    path: "/create-client",
    component: CreateClients,
    icon: <ReceiptIcon sx={{ fontSize: "22px" }} />,
  },
  {
    name: "Create Vehicle",
    path: "/create-vehicle",
    component: CreateVehicle,
    icon: <ReceiptIcon sx={{ fontSize: "22px" }} />,
  },
  {
    name: "Profile",
    path: "/profile",
    component: Profile,
    icon: <ReceiptIcon sx={{ fontSize: "22px" }} />,
  },
  {
    name: "Booking Detail ",
    path: "/booking-detail/:id",
    component: BookingDetail,
    icon: <ReceiptIcon sx={{ fontSize: "22px" }} />,
  },
  {
    name: "Driver Detail ",
    path: "/driver-detail/:id",
    component: DriverDetail,
    icon: <ReceiptIcon sx={{ fontSize: "22px" }} />,
  },
  {
    name: "Vehicle Detail ",
    path: "/vehicle-detail/:id",
    component: VehicleDetail,
    icon: <ReceiptIcon sx={{ fontSize: "22px" }} />,
  },
  {
    name: "Driver Update",
    path: "/driver-update/:id",
    component: UpdateDriver,
    icon: <ReceiptIcon sx={{ fontSize: "22px" }} />,
  },
  {
    name: "Client Update",
    path: "/client-update/:id",
    component: ClientUpdate,
    icon: <ReceiptIcon sx={{ fontSize: "22px" }} />,
  },
  {
    name: "Vehicle Update",
    path: "/vehicle-update/:id",
    component: UpdateVehicle,
    icon: <ReceiptIcon sx={{ fontSize: "22px" }} />,
  },
  {
    name: "Booking Update",
    path: "/booking-update/:id",
    component: UpdateBooking,
    icon: <ReceiptIcon sx={{ fontSize: "22px" }} />,
  },
  {
    name: "Vehicles",
    path: "/vehicles",
    component: Vehicles,
    icon: <ReceiptIcon sx={{ fontSize: "22px" }} />,
  },
  {
    name: "Suplliers",
    path: "/suplliers",
    component: Supplier,
    icon: <ReceiptIcon sx={{ fontSize: "22px" }} />,
  },
  {
    name: "Create Suplliers",
    path: "/create-suplliers",
    component: CreateSupplier,
    icon: <ReceiptIcon sx={{ fontSize: "22px" }} />,
  },
  {
    name: "Update Suplliers",
    path: "/update-suplliers/:id",
    component: UpdateSupplier,
    icon: <ReceiptIcon sx={{ fontSize: "22px" }} />,
  },
  // {
  //   name: "Appointment",
  //   path: "/appointments",
  //   component: Appointments,
  //   icon:<ReceiptIcon sx={{fontSize:'22px'}} />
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
  //   icon:<ReceiptIcon sx={{fontSize:'22px'}} />
  // },
  // {
  //   name: "Places",
  //   path: "/places",
  //   component: Places,
  //   icon:<ReceiptIcon sx={{fontSize:'22px'}} />
  // },
  // {
  //   name: "Create Place",
  //   path: "/create-place",
  //   component: CreatePlace,
  //   icon:<ReceiptIcon sx={{fontSize:'22px'}} />
  // },
  // {
  //   name: "Update Place",
  //   path: "/update-place",
  //   component: UpdatePlace,
  //   icon:<ReceiptIcon sx={{fontSize:'22px'}} />
  // },

  // {
  //   name: "Doctors",
  //   path: "/doctors",
  //   component: Doctors,
  //   icon:<ReceiptIcon sx={{fontSize:'22px'}} />
  // },
  // {
  //   name: "Create Doctor",
  //   path: "/create-doctor",
  //   component: CreateDoctor,
  //   icon:<ReceiptIcon sx={{fontSize:'22px'}} />
  // },
  // {
  //   name: "Update Doctor",
  //   path: "/update-doctor",
  //   component: UpdateDoctor,
  //   icon:<ReceiptIcon sx={{fontSize:'22px'}} />
  // },
  // {
  //   name: "Jobs",
  //   path: "/jobs",
  //   component: Jobs,
  //   icon:<ReceiptIcon sx={{fontSize:'22px'}} />
  // },
  // {
  //   name: "Create Job",
  //   path: "/create-job",
  //   component: CreateJob,
  //   icon:<ReceiptIcon sx={{fontSize:'22px'}} />
  // },
  // {
  //   name: "Update Job",
  //   path: "/update-job",
  //   component: UpdateJob,
  //   icon:<ReceiptIcon sx={{fontSize:'22px'}} />
  // },
  // {
  //   name: "FAQ's",
  //   path: "/faqs",
  //   component: Faqs,
  //   icon:<ReceiptIcon sx={{fontSize:'22px'}} />
  // },
  // {
  //   name: "Create Faq",
  //   path: "/create-faq",
  //   component: CreateFaq,
  //   icon:<ReceiptIcon sx={{fontSize:'22px'}} />
  // },
  // {
  //   name: "Events",
  //   path: "/events",
  //   component: Events,
  //   icon:<ReceiptIcon sx={{fontSize:'22px'}} />
  // },
  // {
  //   name: "Create Event",
  //   path: "/create-event",
  //   component: CreateEvent,
  //   icon:<ReceiptIcon sx={{fontSize:'22px'}} />
  // },
  // {
  //   name: "Update Event",
  //   path: "/update-event",
  //   component: UpdateEvent,
  //   icon:<ReceiptIcon sx={{fontSize:'22px'}} />
  // },
  // {
  //   name: "Settings",
  //   path: "/settings",
  //   component: Settings,
  //   icon:<ReceiptIcon sx={{fontSize:'22px'}} />
  // },
  // {
  //   name: "Block Slots",
  //   path: "/block-slots",
  //   component: BlockSlots,
  //   icon:<ReceiptIcon sx={{fontSize:'22px'}} />
  // },
  // {
  //   name: "User Detail",
  //   path: "/user-detail/:id",
  //   component: UserDetail,
  //   icon:<ReceiptIcon sx={{fontSize:'22px'}} />
  // },
  // {
  //   name: "Chat",
  //   path: "/chat",
  //   component: ChatPage,
  //   icon:<ReceiptIcon sx={{fontSize:'22px'}} />
  // },
  // {
  //   name: "Create Question",
  //   path: "/create-question",
  //   component: CreateQuestion,
  //   icon:<ReceiptIcon sx={{fontSize:'22px'}} />
  // },
  // {
  //   name: "Appointment Detail",
  //   path: "/appointment-detail/:id",
  //   component: AppointmentDetail,
  //   icon:<ReceiptIcon sx={{fontSize:'22px'}} />
  // },
  // {
  //   name: "Topics",
  //   path: "/topics",
  //   component: Topics,
  //   icon:<ReceiptIcon sx={{fontSize:'22px'}} />
  // },
  // {
  //   name: "Posts",
  //   path: "/posts",
  //   component: Posts,
  //   icon:<ReceiptIcon sx={{fontSize:'22px'}} />
  // },
  // {
  //   name: "Create Post",
  //   path: "/create-post",
  // component: CreatePost,
  //   icon:<ReceiptIcon sx={{fontSize:'22px'}} />
  // },
  // {
  //   name: "Update Post",
  //   path: "/update-post/:id",
  //   component: UpdatePost,
  //   icon:<ReceiptIcon sx={{fontSize:'22px'}} />
  // },
  // {
  //   name: "Blogs",
  //   path: "/blogs",
  //   component: Blogs,
  //   icon:<ReceiptIcon sx={{fontSize:'22px'}} />
  // },
  // {
  //   name: "Create Blog",
  //   path: "/create-blog",
  //   component: CreateBlog,
  //   icon:<ReceiptIcon sx={{fontSize:'22px'}} />
  // },
  // {
  //   name: "Update Blog",
  //   path: "/update-blog/:id",
  //   component: UpdateBlog,
  //   icon:<ReceiptIcon sx={{fontSize:'22px'}} />
  // },
];

export default adminRoutes;
