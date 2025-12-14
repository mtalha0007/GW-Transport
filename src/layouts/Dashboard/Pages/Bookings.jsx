import {
  Paper,
  Typography,
  Button,
  Grid,
  Box,
  IconButton,
  Chip,
  CircularProgress,
  InputLabel, // Import TableSortLabel
} from "@mui/material";
import DataTable from "../../../components/DataTable";
import ApiServices from "../../../services/Apis";
import { useEffect, useRef, useState } from "react";
import SelectField from "../../../components/select";
import EditIcon from "@mui/icons-material/Edit";
import ConfirmationDialog from "../../../components/confirmDialog";
import { showPromiseToast } from "../../../components/Toaster";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import { PrimaryButton } from "../../../components/buttons";
import { useNavigate } from "react-router-dom";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import moment from "moment";
import { formatMinutesToTime } from "../../../utils";
import AssignmentIndIcon from "@mui/icons-material/AssignmentInd";
import SimpleDialog from "../../../components/dialog";
import { Controller, set, useForm } from "react-hook-form";
import { ErrorToaster, SuccessToaster } from "../../../components/newToaster";
import { CSVLink } from "react-csv";
import { GetApp as GetAppIcon } from "@mui/icons-material";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";

const AppointmentQuestions = () => {
  const [data, setData] = useState([]);
  const navigate = useNavigate();
  const [drivers, setDrivers] = useState([]);
  const [clientData, setClientData] = useState([]);
  const [selectedDriver, setSelectedDriver] = useState(null);
  const [selectedAssignDriver, setSelectedAssignDriver] = useState("");
  const [selectedClient, setSelectedClient] = useState("");
  const [confirmationDialog, setConfirmationDialog] = useState(false);
  const [openAssignDialog, setOpenAssignDialog] = useState(false);
  const [openStatusDialog, setOpenStatusDialog] = useState(false);
  const [selectedRow, setSelectedRow] = useState(null);
  const [csvData, setCsvData] = useState([]);
  const [csvLoading, setCsvLoading] = useState(false);
  const csvLink = useRef();
  const [filters, setFilters] = useState({
    start_date: null,
    end_date: null,
    status: "",
    assigned: "",
    driver: null, // ✅ new
    client: null,
    transferType: "",
    carType: "",
  });
  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const {
    register,
    handleSubmit,
    getValues,
    setValue,
    control,
    formState: { errors },
  } = useForm();
  const {
    register: register2,
    handleSubmit: handleSubmit2,

    control: control2,
    formState: { errors: errors2 },
  } = useForm();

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

  const getData = async (customFilters = filters) => {
    const obj = {
      page: 1,
      limit: 9999,
      start_date: customFilters.start_date
        ? dayjs(customFilters.start_date).format("YYYY-MM-DD")
        : "",
      end_date: customFilters.end_date
        ? dayjs(customFilters.end_date).format("YYYY-MM-DD")
        : "",
      status: customFilters.status?.name || "",
      driver_id: customFilters.driver?._id || "",
      client_id: customFilters.client?._id || "",
    };

    try {
      const data = await ApiServices.getBookings(obj);
      setData(data?.data);
    } catch (error) {
      console.error("Error fetching bookings:", error);
    }
  };

  const getDriverData = async () => {
    const obj = {
      page: 1,
      limit: 9999,
    };
    try {
      const data = await ApiServices.GetDrivers(obj);

      const getNameData = data?.data?.drivers
        ?.filter((item) => item?.role !== "admin")
        ?.map((item) => {
          return {
            ...item,
            name: `${item?.name} (${item?.user_name})`,
            value: item?._id,
          };
        });

      setDrivers(getNameData);
    } catch (error) {
      console.error("Error fetching location:", error);
    }
  };
  const getClientData = async () => {
    const obj = {
      page: 1,
      limit: 9999,
    };
    try {
      const data = await ApiServices.getClients(obj);
      setClientData(data?.data?.clients);
    } catch (error) {
      console.error("Error fetching location:", error);
    }
  };
  const transformedBookingData =
    data?.map((booking, index) => ({
      serialNo: index + 1,
      bookingId: booking.bookingReference || "-",
      invoiceNumber: booking.invoice_number || "-",
      date: moment.utc(booking.date).format("DD-MM-YYYY"),
      // pickup_date: moment(booking.pickup_date).format("DD-MM-YYYY"),
      pickUpTime: booking.pickUpTime
        ? formatMinutesToTime(booking.pickUpTime)
        : "-",
      clientName: booking?.client_id
        ? booking?.client_id?.name
        : booking.clientName,
        supplierName:booking?.supplier_id?.name || "-",
      passengerName: booking.passengerName || "-",
      contact: booking.passengerContact || "-",
      bookingType: booking.bookingType || "-",
      pickUpLocation: booking.pickUpLocation || "-",
      dropOffLocation: booking.dropOffLocation || "-",
      flightNumber: booking.flightNumber || "-",
      bags: booking.bags || "0",
      vehicleCategory: booking.vehicleCategory || "-",
      driverName: booking.driver_id?.name || "-",
currency:booking.currency || "-",
price:booking.price || "-",
      status: booking.status || "-",
      remarks:booking.remarks
    })) || [];

  const downloadCsv = () => {
    setCsvLoading(true);
    try {
      // Company Branding (center aligned in Excel)
      const companyHeader = ["", "", "SandMartin Tourism", "", "", ""];
      const subHeader = ["", "", "Booking Report", "", "", ""];
      const dateHeader = [
        "",
        "",
        `Report Generated: ${moment().format("DD-MM-YYYY hh:mm A")}`,
        "",
        "",
        "",
      ];
      const emptyRow = ["", "", "", "", "", ""];

      // CSV Headers
      const csvHeaders = [
        "Sr. No.",
        "Booking Ref",
        "Invoice No",
        "Date",
        // "PickUp Date",
        "PickUp Time",
        "Client Name",
        "Guest",
        "Currency",
        "Price",
        "Mobile Number",
        "Flight No",
        "Transfer Type",
        "PickUp Location",
        "DropOff Location",
        "Car Class",
        "Supplier",
        "Driver",
        "Status",
        "Remarks"
      ];

      // CSV Rows
      const csvRows = transformedBookingData.map((b) => [
        b.serialNo,
        b.bookingId,
        b.invoiceNumber,
        b.date,
        // b.pickup_date,
        b.pickUpTime,
        b.clientName,
        b.passengerName,
        b.currency,
        b.price,
        b.contact,
        b.flightNumber,
        b.bookingType,
        b.pickUpLocation,
        b.dropOffLocation,
        b.vehicleCategory,
        b.supplierName,
        b.driverName,
        b.status,
        b.remarks,
      ]);

      // Summary block
      const totalBookings = [`Total Bookings: ${csvRows.length}`];
      const confirmedCount = [
        `Confirmed: ${csvRows.filter((row) => row[15] === "Confirmed").length}`,
      ];
      const pendingCount = [
        `Pending: ${csvRows.filter((row) => row[15] === "Pending").length}`,
      ];

      // Final CSV Data
      const finalCsvData = [
        companyHeader,
        subHeader,
        dateHeader,
        emptyRow,
        csvHeaders,
        ...csvRows,
        emptyRow,
        ["Summary"],
        totalBookings,
        confirmedCount,
        pendingCount,
      ];

      setCsvData(finalCsvData);

      // Trigger Download
      setTimeout(() => {
        if (csvLink.current) {
          csvLink.current.link.click();
        }
        setCsvLoading(false);
      }, 100);
    } catch (error) {
      console.error("Error generating CSV:", error);
      setCsvLoading(false);
    }
  };

  // Column definitions with sorting
  const columns = [
    {
      header: "Booking Reference",
      accessorKey: "bookingReference",
    },
    {
      header: "Invoice Number",
      accessorKey: "invoice_number",
    },

    {
      header: "Booking Date",
      accessorKey: "date",
      cell: ({ row }) => (
        <Box>{moment.utc(row?.original?.date).format("DD/MM/YYYY")}</Box>
      ),
    },
    // {
    //   header: "PickUp Date",
    //   accessorKey: "date",
    //   cell: ({ row }) => (
    //     <Box sx={{ textTransform: "capitalize" }}>
    //       { row?.original?.pickup_date ?moment(row?.original?.pickup_date).format("DD/MM/YYYY") : "-"}
    //     </Box>
    //   ),
    // },
    {
      header: "Pick Up Time",
      accessorKey: "pickUpTime",
      cell: ({ row }) => (
        <Box sx={{ textTransform: "capitalize" }}>
          {/* {moment(row?.pickUpTime).format("DD/MM/YYYY hh:mm A")} */}
          {formatMinutesToTime(row?.original?.pickUpTime)}
        </Box>
      ),
    },

    {
      header: "Client Name",
      accessorFn: (row) => row?.client_id?.name || row?.clientName || "",
      cell: ({ row }) =>
        row?.original?.client_id?.name || row?.original?.clientName || "",
    },
    {
      header: "Guest",
      accessorKey: "passengerName",
    },
    {
      header: "Price",
      accessorKey: "price",
      cell: ({ row }) =>
        `${row.original?.currency ? row.original.currency : "AED"} ${
          row.original?.price ? row.original.price : "0"
        }`,
    },
    {
      header: "Mobile Number",
      accessorKey: "passengerContact",
    },
    {
      header: "Flight Number",
      accessorKey: "flightNumber",
      cell: ({ row }) =>
        row.original?.flightNumber ? row.original.flightNumber : "-",
    },
    {
      header: "Transfer Type",
      accessorKey: "bookingType",
    },
    {
      header: "Pick Up Location",
      accessorKey: "pickUpLocation",
    },
    {
      header: "Drop Off Location",
      accessorKey: "dropOffLocation",
    },
    {
      header: "Car Class",
      accessorKey: "vehicleCategory",
    },
    {
      header: "Supplier Name",
      accessorFn: (row) => row?.supplier_id?.name || row?.supplierName || "",
      cell: ({ row }) =>
        row?.original?.supplier_id?.name || row?.original?.supplierName || "",
    },
    {
      header: "Status",
      cell: ({ row }) => (
        <Box sx={{ display: "flex", justifyContent: "center" }}>
          {/* <Typography sx={{fontSize:"14px",fontWeight:'bold'}}>
              {row?.original?.status ? row?.original?.status : ""}
            </Typography> */}
          <Chip
            label={row?.original?.status || ""}
            variant="outlined"
            color={getStatusColor(row?.original?.status)}
            sx={{
              cursor: "pointer",
              backgroundColor: getStatusColor(row?.original?.status),
              color: "#fff",
              fontWeight: 500,
              ":hover": {
                backgroundColor: getStatusColor(row?.original?.status),
              },
            }}
            onClick={() => {
              setSelectedRow(row?.original);
              setOpenStatusDialog(true);
            }}
          />
        </Box>
      ),
    },
    {
      header: "Assigned Driver",
      cell: ({ row }) => (
        <Box sx={{ display: "flex", justifyContent: "center" }}>
          <Chip
            label={
              row?.original?.driver_id?.user_name
                ? `${row?.original?.driver_id?.name} (${row?.original?.driver_id?.user_name})`
                : "Assign Driver"
            }
            variant="outlined"
            sx={{ cursor: "pointer" }}
            onClick={() => {
              if (row?.original?.status !== "Completed") {
                setSelectedRow(row?.original);
                setOpenAssignDialog(true);
              }
            }}
          />
        </Box>
      ),
    },
    {
      header: "Remarks",
      accessorFn: (row) => row?.remarks,
      cell: ({ row }) =>
        row?.original?.remarks,
    },
    {
      header: "Actions",
      cell: ({ row }) => (
        <Box>
          <IconButton
            onClick={() => {
              navigate(`/booking-detail/${row?.original?._id}`);
            }}
          >
            <RemoveRedEyeIcon sx={{ fontSize: "16px" }} />
          </IconButton>
          <IconButton
            onClick={() => {
              navigate(`/booking-update/${row?.original?._id}`);
            }}
          >
            <EditIcon sx={{ fontSize: "16px" }} />
          </IconButton>
          <IconButton
            onClick={() => {
              setSelectedRow(row?.original);
              setConfirmationDialog(true);
            }}
          >
            <DeleteOutlineIcon sx={{ fontSize: "16px" }} />
          </IconButton>
        </Box>
      ),
    },
  ];
  const HandleDelete = async () => {
    try {
      let obj = {
        id: selectedRow?._id,
      };

      const promise = ApiServices.DeleteBooking(obj);

      // Handle the API response properly
      const response = await promise;
      console.log(response);

      SuccessToaster(response?.message);
    } catch (error) {
      ErrorToaster(error);
    } finally {
      getData();
    }
  };
  const AssignDriver = async (data) => {
    const obj = {
      id: selectedRow?._id,
      driver_id: selectedDriver?._id,
    };
    try {
      const promise = ApiServices.UpdateBooking(obj);
      const response = await promise;

      SuccessToaster(response?.message);

      setOpenAssignDialog(false);
      navigate("/booking");
      getData();
    } catch (error) {
      ErrorToaster(error);
    } finally {
      setLoader(false);
    }
  };
  const updateStatus = async (data) => {
    console.log(data);
    const obj = {
      id: selectedRow?._id,
      status: data?.status?.name,
    };
    console.log(obj);
    try {
      const promise = ApiServices.UpdateBooking(obj);
      const response = await promise;

      SuccessToaster(response?.message);

      setOpenStatusDialog(false);
      navigate("/booking");
      getData();
    } catch (error) {
      ErrorToaster(error);
    } finally {
      setLoader(false);
    }
  };

  useEffect(() => {
    getData();
    getDriverData();
    getClientData();
  }, []);

  return (
    <div>
      
      <CSVLink
        data={csvData}
        filename={`Bookings_Report_${moment().format("DD-MM-YYYY")}.csv`}
        ref={csvLink}
        style={{ display: "none" }}
      />

      <ConfirmationDialog
        open={confirmationDialog}
        onClose={() => setConfirmationDialog(false)}
        message={"Are you sure you want to delete?"}
        action={async () => {
          setConfirmationDialog(false);
          HandleDelete();
        }}
      />
      <Paper sx={{ width: "100%", overflow: "hidden", boxShadow: "none" }}>
        <Grid
          container
          justifyContent="space-between"
          alignItems="center"
          mb={3}
        >
          {/* Left Side Heading */}
          <Grid item>
            <Typography variant="h4" sx={{ fontWeight: 500 }}>
              Bookings
            </Typography>
          </Grid>

          {/* Right Side Buttons */}
          <Grid item display="flex" gap={2}>
            <PrimaryButton
              onClick={() => navigate("/create-booking")}
              title="Create"
            />

            <Button
              variant="contained"
              startIcon={
                csvLoading ? (
                  <CircularProgress size={20} color="inherit" />
                ) : (
                  <GetAppIcon />
                )
              }
              onClick={downloadCsv}
              disabled={csvLoading || transformedBookingData.length === 0}
              sx={{
                bgcolor: "#191d31",
                px: 3,
                py: 1.2,
                textTransform: "none",
              }}
            >
              {csvLoading ? "Generating..." : "Export to Excel"}
            </Button>
          </Grid>
        </Grid>
        <Paper sx={{ p: 2, mb: 3 }}>
          <Grid container spacing={2}>
            {/* Date Filters */}
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <Grid item xs={12} md={3}>
                <InputLabel
                  sx={{
                    fontWeight: "bold",
                    mb: 1.4,
                  }}
                >
                  Start Date{" "}
                </InputLabel>
                <DatePicker
                  value={filters.start_date}
                  onChange={(newValue) =>
                    handleFilterChange("start_date", newValue)
                  }
                  slotProps={{
                    textField: {
                      size: "small",
                      fullWidth: true,
                      sx: {
                        "& .MuiOutlinedInput-root": {
                          "& fieldset": {
                            border: "2px solid rgb(0 0 0 / 87%)",
                          },
                        },
                      },
                    },
                  }}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <InputLabel
                  sx={{
                    fontWeight: "bold",
                    mb: 1.4,
                  }}
                >
                  End Date{" "}
                </InputLabel>
                <DatePicker
                  value={filters.end_date}
                  minDate={filters.start_date || null}
                  onChange={(newValue) =>
                    handleFilterChange("end_date", newValue)
                  }
                  slotProps={{
                    textField: {
                      size: "small",
                      fullWidth: true,
                      sx: {
                        "& .MuiOutlinedInput-root": {
                          "& fieldset": {
                            border: "2px solid rgb(0 0 0 / 87%)",
                          },
                        },
                      },
                    },
                  }}
                />
              </Grid>
            </LocalizationProvider>

            {/* Status Filter */}
            <Grid item xs={12} md={3}>
              <SelectField
                size="small"
                label="Status"
                options={[
                  { name: "Pending", value: "Pending" },
                  { name: "Go/On the way", value: "Go/On the way" },
                  {
                    name: "Arrived at pickup location",
                    value: "Arrived at pickup location",
                  },
                  { name: "No show", value: "No show" },
                  { name: "Collected", value: "Collected" },
                  { name: "Completed", value: "Completed" },
                  { name: "Cancelled", value: "Cancelled" },
                ]}
                selected={filters.status}
                onSelect={(val) => handleFilterChange("status", val)}
              />
            </Grid>

            {/* Assigned Filter */}
            <Grid item xs={12} md={3}>
              <SelectField
                size="small"
                label="Assign To :"
                options={drivers}
                selected={filters.driver}
                onSelect={(value) => handleFilterChange("driver", value)}
              />
            </Grid>

            {/* Client Filter */}
            <Grid item xs={12} md={3}>
              <SelectField
                size="small"
                label="Client"
                options={clientData}
                selected={filters.client}
                onSelect={(val) => handleFilterChange("client", val)}
              />
            </Grid>

            {/* Transfer Type Filter */}
            {/* <Grid item xs={12} md={2}>
              <SelectField
                size="small"
                label="Transfer Type"
                options={[
                  { name: "One Way", value: "one_way" },
                  { name: "Round Trip", value: "round_trip" },
                ]}
                selected={filters.transferType}
                onSelect={(val) => handleFilterChange("transferType", val)}
              />
            </Grid> */}

            {/* Car Type Filter */}
            {/* <Grid item xs={12} md={2}>
              <SelectField
                size="small"
                label="Car Type"
                options={[
                  { name: "SUV", value: "suv" },
                  { name: "Sedan", value: "sedan" },
                  { name: "Van", value: "van" },
                ]}
                selected={filters.carType}
                onSelect={(val) => handleFilterChange("carType", val)}
              />
            </Grid> */}
          </Grid>

          {/* Apply / Reset Buttons */}
          <Box mt={2} display="flex" gap={2} justifyContent={"flex-end"}>
            <PrimaryButton
              bgcolor={"#191d31"}
              title="Apply Filters"
              onClick={() => {
                getData();
              }}
            />
            <PrimaryButton
              bgcolor={"#f44336"}
              title="Reset Filters"
              onClick={() => {
                const resetFilters = {
                  start_date: null,
                  end_date: null,
                  status: "",
                  driver: null,
                  client: null,
                  transferType: "",
                  carType: "",
                };
                setFilters(resetFilters);
                getData(resetFilters);
              }}
            />
          </Box>
        </Paper>

        <DataTable data={data} columns={columns} />
      </Paper>

      <SimpleDialog
        open={openAssignDialog}
        onClose={() => setOpenAssignDialog(false)}
        title={"Assign Driver"}
      >
        <Box component="form" onSubmit={handleSubmit(AssignDriver)}>
          <Grid container>
            <Grid item xs={12} sm={12}>
              <SelectField
                size={"small"}
                label={"Driver :"}
                options={drivers}
                selected={selectedDriver}
                onSelect={(value) => {
                  setSelectedDriver(value);
                }}
                error={errors?.driver?.message}
                register={register("driver", {
                  required: "Please select driver.",
                })}
              />
            </Grid>

            <Grid container sx={{ justifyContent: "center" }}>
              <Grid
                item
                xs={6}
                sm={6}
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
                    setOpenAssignDialog(false);
                  }}
                  bgcolor={"#FF1F25"}
                  title="No,Cancel"
                />
              </Grid>
            </Grid>
          </Grid>
        </Box>
      </SimpleDialog>
      <SimpleDialog
        open={openStatusDialog}
        onClose={() => setOpenStatusDialog(false)}
        title={"Change Status"}
      >
        <Box component="form" onSubmit={handleSubmit2(updateStatus)}>
          <Grid container>
            <Grid item xs={12} sm={12}>
              <Controller
                name="status"
                control={control2}
                rules={{ required: "Please select Status" }}
                render={({ field }) => (
                  <SelectField
                    size="small"
                    label="Status *"
                    fullWidth
                    options={[
                      { id: "pending", name: "Pending" },
                      { id: "go", name: "Go/On the way" },
                      { id: "arrived", name: "Arrived at pickup location" },
                      { id: "noshow", name: "No show" },
                      { id: "collected", name: "Collected" },
                      { id: "completed", name: "Completed" },
                      { id: "cancelled ", name: "Cancelled" },
                    ]}
                    selected={field.value}
                    onSelect={(value) => field.onChange(value)} // updates value
                    error={errors2?.status?.message}
                  />
                )}
              />
            </Grid>

            <Grid container sx={{ justifyContent: "center" }}>
              <Grid
                item
                xs={6}
                sm={6}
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
    </div>
  );
};

export default AppointmentQuestions;
