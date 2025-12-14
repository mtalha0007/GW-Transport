import {
  Box,
  Grid,
  Typography,
  InputLabel,
  Paper,
  Select,
  FormControl,
  MenuItem,
  InputAdornment,
  IconButton,
  TextField,
} from "@mui/material";
import { PrimaryButton } from "../../../components/buttons";
import InputField from "../../../components/input";
import SelectField from "../../../components/select";
import { showPromiseToast } from "../../../components/Toaster";
import ApiServices from "../../../services/Apis";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Controller, set, useForm } from "react-hook-form";
import {
  DatePicker,
  LocalizationProvider,
  TimePicker,
} from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { formatTimeToMinutes } from "../../../utils";
import moment from "moment";
import dayjs from "dayjs";
import { ErrorToaster, SuccessToaster } from "../../../components/newToaster";
import MonetizationOnIcon from "@mui/icons-material/MonetizationOn";
import EuroIcon from "@mui/icons-material/Euro";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import CurrencyPoundIcon from "@mui/icons-material/CurrencyPound";
import CurrencyExchangeIcon from "@mui/icons-material/CurrencyExchange";
import AddIcon from "@mui/icons-material/Add";
import SimpleDialog from "../../../components/dialog";
import {Images} from "../../../assets/images/index"

const CreateBooking = () => {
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
    getValues: getValues2,
    setValue: setValue2,
    control: control2,
    formState: { errors: errors2 },
  } = useForm();
  const {
    register: register3,
    handleSubmit: handleSubmit3,
    getValues: getValues3,
    setValue: setValue3,
    control: control3,
    formState: { errors: errors3 },
  } = useForm();
  const navigate = useNavigate();
  const [loader, setLoader] = useState(false);
  const [loader2, setLoader2] = useState(false);
  const [openClientDialog, setOpenClientDialog] = useState(false);
  const [openSupplierDialog, setOpenSupplierDialog] = useState(false);
  const [clientData, setClientData] = useState([]);
  const [supplierData, setSupplierData] = useState([]);
  const [currency, setCurrency] = useState("AED");
  const [selectedClient, setSelectedClient] = useState("");
  const [selectedSupplier, setSelectedSupplier] = useState("");



 
  const currencyOptions = [
    { id: "AED", name: "AED", icon: <img src={Images.aed} alt="AED" width={18} height={18} /> },
    { id: "USD", name: "Dollar", icon: <AttachMoneyIcon fontSize="small" /> },
    { id: "EUR", name: "Euro", icon: <EuroIcon fontSize="small" /> },
    { id: "GBP", name: "Pound", icon: <CurrencyPoundIcon fontSize="small" /> },
  ];

  
  const onSubmit = async (data) => {
    console.log(
      formatTimeToMinutes(moment(data?.pickUpTime).format("hh:mm A"))
    );
    setLoader(true);
    let obj = {
      date: data?.date,
      invoice_number: data?.invoice_number,
      bookingReference: data?.bookingReference,
      bookingType: data?.bookingType?.name,
      clientName: "",
      client_id: selectedClient?._id,
      supplier_id: selectedSupplier?._id,
      passengerName: data?.passengerName,
      pickUpTime: formatTimeToMinutes(data?.pickUpTime),
      pickUpLocation: data?.pickUpLocation,
      dropOffLocation: data?.dropOffLocation,
      passengerContact: data?.passengerContact,
      passengerQty: {
        adult: data?.adult,
        child: data?.child,
        booster: data?.booster,
        infant: data?.infant,
      },
      flightNumber: data?.flightNumber,
      bags: data?.bags,
      vehicleCategory: data?.vehicleCategory?.name,
      remarks: data?.remarks,
      price: data?.price,
      payment_type: data?.paymentType?.name,
      pickup_date: data?.pickup_date,
      currency: data?.currency,
    };
    console.log(obj);
    try {
      const promise = ApiServices.CreateBooking(obj);
      const response = await promise;
      SuccessToaster(response?.message);

      navigate("/booking");
    } catch (error) {
      ErrorToaster(error);
    } finally {
      setLoader(false);
    }
  };
  const onSubmit2 = async (data) => {
    setLoader(true);
    let obj = {
      name: data?.client_name,
      phone: data?.phoneNumber,
      email: data?.email,
    };
    console.log(obj);
    try {
      const promise = ApiServices.CreateClient(obj);
      const response = await promise;
      setSelectedClient(response?.data?.client);
      setOpenClientDialog(false);
      SuccessToaster(response?.message);
      getClientData();
    } catch (error) {
      ErrorToaster(error);
    } finally {
      setLoader(false);
    }
  };
  const onSubmit3 = async (data) => {
    setLoader2(true);
    let obj = {
      name: data?.client_name,
      phone: data?.phoneNumber,
      email: data?.email,
    };
    console.log(obj);
    try {
      const promise = ApiServices.createSupplier(obj);
      const response = await promise;
      setSelectedSupplier(response?.data?.client);
      setOpenSupplierDialog(false);
      SuccessToaster(response?.message);
      getSupplierData();
    } catch (error) {
      ErrorToaster(error);
    } finally {
      setLoader2(false);
    }
  };
  const getData = async (type) => {
    try {
      const data = await ApiServices.getBookingsInvoiceNo();
      setValue("invoice_number", data?.data?.invoice_number || "");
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
  const getSupplierData = async () => {
    const obj = {
      page: 1,
      limit: 9999,
    };
    try {
      const data = await ApiServices.getsuppliers(obj);
      setSupplierData(data?.data?.suppliers);
    } catch (error) {
      console.error("Error fetching location:", error);
    }
  };

  useEffect(() => {
    getData();
    getClientData();
    getSupplierData()
  }, []);

  return (
    <div>
      <Paper sx={{ width: "100%", boxShadow: "none", height: "auto" }}>
        <Typography variant="h4" sx={{ mb: 4, fontWeight: 500 }}>
          Create Booking
        </Typography>

        <Box component={"form"} onSubmit={handleSubmit(onSubmit)}>
          <Grid container mt={4} gap={2}>
            {/* Date */}
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <Grid item xs={5}>
                <InputLabel sx={{ fontWeight: 700 }}>Date *</InputLabel>
                <Controller
                  name="date"
                  control={control}
                  rules={{ required: "Please select a date" }}
                  defaultValue={dayjs()}
                  render={({ field }) => (
                    <DatePicker
                      {...field}
                      value={field.value || null}
                      format="DD/MM/YYYY"
                      onChange={(newValue) => {
                        field.onChange(newValue);
                        setValue("date", newValue);
                      }}
                      disablePast={true}
                      slotProps={{
                        textField: {
                          size: "small",
                          fullWidth: true,
                          sx: {
                            "& .MuiOutlinedInput-root": {
                              mt: 1,
                              height: "43px",
                              borderRadius: "5px",
                              "& fieldset": { border: "2px solid #191d31" },
                              "&:hover fieldset": {
                                border: "2px solid #191d31",
                              },
                              "&.Mui-focused fieldset": {
                                border: "2px solid #191d31 !important",
                              },
                            },
                          },
                        },
                      }}
                    />
                  )}
                />
                {errors.date && (
                  <Typography color="#d32f2f" sx={{ fontSize: "12px" }}>
                    {errors.date.message}
                  </Typography>
                )}
              </Grid>
            </LocalizationProvider>

            {/* Booking Reference */}
            <Grid item xs={5}>
              <InputLabel sx={{ fontWeight: 700 }}>Invoice No*</InputLabel>

              <InputField
                //   label={"Invoice *"}
                disabled={true}
                size={"small"}
                placeholder={"Invoice No"}
                error={errors?.invoice_number?.message}
                register={register("invoice_number")}
              />
            </Grid>
            <Grid item xs={5}>
              <InputLabel sx={{ fontWeight: 700 }}>
                Booking Reference *
              </InputLabel>

              <InputField
                //   label={"Booking Reference *"}
                size={"small"}
                placeholder={"Booking Reference"}
                error={errors?.bookingReference?.message}
                register={register("bookingReference", {
                  required: "Please enter booking reference.",
                })}
              />
            </Grid>

            {/* Booking Type */}
            <Grid item xs={5}>
              <Controller
                name="bookingType"
                control={control}
                rules={{ required: "Please select booking type." }}
                render={({ field }) => (
                  <SelectField
                    size="small"
                    label="Booking Type *"
                    fullWidth
                    options={[
                      { id: "full_day", name: "Chauffeur Full Day" },
                      { id: "half_day", name: "Chauffeur Half Day" },
                      { id: "arrival", name: "Arrival" },
                      { id: "departure", name: "Departure" },
                      { id: "hourly", name: "Hourly" },
                      { id: "transfer", name: "Transfer" },
                    ]}
                    selected={field.value}
                    onSelect={(value) => field.onChange(value)} // updates value
                    error={errors?.bookingType?.message}
                  />
                )}
              />
            </Grid>

            {/* Client Name */}
            {console.log(selectedClient)}
            <Grid item xs={5}>
  <InputLabel sx={{ fontWeight: 700 }}>Client Name *</InputLabel>

  <Controller
    name="clientName"
    control={control}
    rules={{ required: "Please select a client." }}
    render={({ field, fieldState: { error } }) => (
      <TextField
        select
        size="small"
        value={field.value || ""}
        sx={{
          mt: 1,
          "& .MuiOutlinedInput-root": {
            border: "2px solid #191d31 !important",
            "&:hover fieldset": { border: "none" },
            "&.Mui-focused fieldset": { border: "none" },
            "& fieldset": { border: "none" },
          },
        }}
        onChange={(e) => {
          field.onChange(e.target.value); // Update react-hook-form state
          setSelectedClient(e.target.value); // Store selected object in state
        }}
        placeholder="Select Client"
        error={!!error}
        helperText={error?.message}
        fullWidth
        SelectProps={{
          IconComponent: () => null, // Removes dropdown arrow
          renderValue: (selected) => selected?.name || "Select Client",
        }}
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <IconButton
                size="small"
                color="primary"
                onClick={() => setOpenClientDialog(true)}
              >
                <AddIcon fontSize="small" />
              </IconButton>
            </InputAdornment>
          ),
        }}
      >
        {clientData.map((client) => (
          <MenuItem key={client.id} value={client}>
            {client.name}
          </MenuItem>
        ))}
      </TextField>
    )}
  />
</Grid>
            <Grid item xs={5}>
  <InputLabel sx={{ fontWeight: 700 }}>Supplier Name *</InputLabel>

  <Controller
    name="supplierName"
    control={control}
    // rules={{ required: "Please select a client." }}
    render={({ field, fieldState: { error } }) => (
      <TextField
        select
        size="small"
        value={field.value || ""}
        sx={{
          mt: 1,
          "& .MuiOutlinedInput-root": {
            border: "2px solid #191d31 !important",
            "&:hover fieldset": { border: "none" },
            "&.Mui-focused fieldset": { border: "none" },
            "& fieldset": { border: "none" },
          },
        }}
        onChange={(e) => {
          field.onChange(e.target.value); // Update react-hook-form state
          setSelectedSupplier(e.target.value); // Store selected object in state
        }}
        placeholder="Select Supplier"
        error={!!error}
        helperText={error?.message}
        fullWidth
        SelectProps={{
          IconComponent: () => null, // Removes dropdown arrow
          renderValue: (selected) => selected?.name || "Select Supplier",
        }}
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <IconButton
                size="small"
                color="primary"
                onClick={() => setOpenSupplierDialog(true)}
              >
                <AddIcon fontSize="small" />
              </IconButton>
            </InputAdornment>
          ),
        }}
      >
        {supplierData?.map((client) => (
          <MenuItem key={client.id} value={client}>
            {client.name}
          </MenuItem>
        ))}
      </TextField>
    )}
  />
</Grid>



            {/* Passenger Name */}
            <Grid item xs={5}>
              <InputLabel sx={{ fontWeight: 700 }}>Passenger Name *</InputLabel>

              <InputField
                //   label={"Passenger Name *"}
                size={"small"}
                placeholder={"Passenger Name"}
                error={errors?.passengerName?.message}
                register={register("passengerName", {
                  required: "Please enter passenger name.",
                })}
              />
            </Grid>

            {/* Pick Up Time */}
            {/* <LocalizationProvider dateAdapter={AdapterDayjs}>
              <Grid item xs={5}>
                <InputLabel sx={{ fontWeight: 700 }}>PickUp Date *</InputLabel>
                <Controller
                  name="pickup_date"
                  control={control}
                  rules={{ required: "Please select pickup date" }}
                  defaultValue={dayjs()}
                  render={({ field }) => (
                    <DatePicker
                      {...field}
                      value={field.value || null}
                      format="DD/MM/YYYY"
                      onChange={(newValue) => {
                        field.onChange(newValue);
                        setValue("pickup_date", newValue);
                      }}
                      disablePast={true}
                      slotProps={{
                        textField: {
                          size: "small",
                          fullWidth: true,
                          sx: {
                            "& .MuiOutlinedInput-root": {
                              mt: 1,
                              height: "43px",
                              borderRadius: "5px",
                              "& fieldset": { border: "2px solid #191d31" },
                              "&:hover fieldset": {
                                border: "2px solid #191d31",
                              },
                              "&.Mui-focused fieldset": {
                                border: "2px solid #191d31 !important",
                              },
                            },
                          },
                        },
                      }}
                    />
                  )}
                />
                {errors.pickup_date && (
                  <Typography color="#d32f2f" sx={{ fontSize: "12px" }}>
                    {errors.pickup_date.message}
                  </Typography>
                )}
              </Grid>
            </LocalizationProvider> */}
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <Grid item xs={5}>
                <InputLabel sx={{ fontWeight: 700 }}>Pick Up Time</InputLabel>
                <Controller
                  name="pickUpTime"
                  control={control}
                  rules={{ required: "Please enter your pickup time." }}
                  render={({ field }) => (
                    <TimePicker
                      {...field}
                      ampm={false}
                      value={field.value ? dayjs(field.value, "HH:mm") : null}
                      onChange={(newValue) => {
                        const timeString = dayjs(newValue).format("HH:mm");
                        setValue("pickUpTime", timeString);
                        field.onChange(timeString);
                      }}
                      slotProps={{
                        textField: {
                          size: "small",
                          fullWidth: true,
                          error: Boolean(errors.pickUpTime),
                          helperText: errors.pickUpTime?.message,
                          sx: {
                            "& .MuiOutlinedInput-root": {
                              mt: 1,
                              borderRadius: "5px",
                              "& fieldset": { border: "2px solid #191d31" },
                              "&:hover fieldset": {
                                border: "2px solid #191d31",
                              },
                              "&.Mui-focused fieldset": {
                                border: "2px solid #191d31 !important",
                              },
                            },
                          },
                        },
                      }}
                    />
                  )}
                />
              </Grid>
            </LocalizationProvider>

            {/* Pick Up Location */}
            <Grid item xs={5}>
              <InputLabel sx={{ fontWeight: 700 }}>
                Pick Up Location *
              </InputLabel>

              <InputField
                // label={"Pick Up Location *"}
                size={"small"}
                placeholder={"Pick Up Location"}
                error={errors?.pickUpLocation?.message}
                register={register("pickUpLocation", {
                  required: "Please enter pick up location.",
                })}
              />
            </Grid>

            {/* Drop Off Location */}
            <Grid item xs={5}>
              <InputLabel sx={{ fontWeight: 700 }}>
                Drop Off Location *
              </InputLabel>

              <InputField
                // label={"Drop Off Location *"}
                size={"small"}
                placeholder={"Drop Off Location"}
                error={errors?.dropOffLocation?.message}
                register={register("dropOffLocation", {
                  required: "Please enter drop off location.",
                })}
              />
            </Grid>

            {/* Passenger Contact */}
            <Grid item xs={5}>
              <InputLabel sx={{ fontWeight: 700 }}>
                Passenger Contact *
              </InputLabel>

              <InputField
                size="small"
                placeholder="Passenger Contact"
                error={errors?.passengerContact?.message}
                register={register("passengerContact", {
                  required: "Please enter passenger contact.",
                  pattern: {
                    value: /^[0-9]+$/,
                    message: "Only numbers are allowed",
                  },
                })}
                onKeyDown={(e) => {
                  if (
                    !/[0-9]/.test(e.key) &&
                    e.key !== "Backspace" &&
                    e.key !== "Tab"
                  ) {
                    e.preventDefault();
                  }
                }}
              />
            </Grid>
            <Grid item xs={5}>
              <Controller
                name="currency"
                control={control}
                defaultValue="AED"
                rules={{ required: "Please select currency." }}
                render={({ field }) => (
                  <FormControl size="small" fullWidth>
                    <InputLabel
                      sx={{
                        color: "rgb(0 0 0 / 60%)",
                        lineHeight: "1.4375em",
                        fontSize: "1.4rem",
                        fontWeight: "bold",
                        top:"8px",
                        ml: "-12px",
                        "&.Mui-focused": {
                          color: "rgb(0 0 0 / 60%)", // keeps label color constant
                        },
                      }}
                    >
                      Currency *
                    </InputLabel>
                    <Select
                      {...field}
                      sx={{
                        mt: 4, // mt: 3 hata do, chhoti spacing milegi
                        height: "41px", // select box ki height fix
                        border: "2px solid #191d31 !important",
                        borderRadius: "4px",
                        fontSize: "0.9rem", // thoda text chhota
                        "& .MuiSelect-select": {
                          padding: "6px 8px", // andar ka padding kam
                        },
                        "& fieldset": {
                          border: "none",
                        },
                        "&.Mui-focused": {
                          border: "2px solid #191d31 !important",
                          boxShadow: "none",
                        },
                      }}
                    >
                      {currencyOptions.map((option) => (
                        <MenuItem key={option.id} value={option.id}>
                          <Grid container alignItems="center" spacing={1}>
                            <Grid item  sx={{mt:'4px !important'}}>{option.icon}</Grid>
                            <Grid item>{option.name}</Grid>
                          </Grid>
                        </MenuItem>
                      ))}
                    </Select>

                    {errors?.currency && (
                      <span style={{ color: "red", fontSize: "12px" }}>
                        {errors.currency.message}
                      </span>
                    )}
                  </FormControl>
                )}
              />
            </Grid>

            <Grid item xs={5}>
              <Controller
                name="vehicleCategory"
                control={control}
                defaultValue=""
                rules={{ required: "Please select vehicle category." }}
                render={({ field }) => (
                  <SelectField
                    size="small"
                    label="Vehicle Category *"
                    fullWidth
                    options={[
                      { id: "Business Class", name: "Business Class" },
                      { id: "Business Van", name: "Business Van" },
                      { id: "Economy", name: "Economy" },
                      { id: "Economy Van", name: "Economy Van" },
                      { id: "SUV", name: "SUV" },
                      { id: "First Class", name: "First Class" },
                      { id: "Mini Bus", name: "Mini Bus" },
                    ]}
                    selected={field.value}
                    onSelect={(value) => field.onChange(value)}
                    error={errors?.vehicleCategory?.message}
                  />
                )}
              />
            </Grid>

            {/* Passenger Qty */}
            <Grid item xs={12}>
              <InputLabel sx={{ fontWeight: 700 }}>Passenger Qty</InputLabel>
              <Grid container spacing={2}>
                {["Adult", "Child", "Booster", "Infant"].map((label) => (
                  <Grid item xs={2.55} key={label}>
                    <InputLabel>{label}</InputLabel>
                    <InputField
                      size="small"
                      placeholder={label}
                      type="text"
                      register={register(label.toLowerCase())} // also validate with react-hook-form
                    />
                  </Grid>
                ))}
              </Grid>
            </Grid>

            {/* Flight Number */}
            <Grid item xs={5}>
              <InputField
                label={"Flight Number"}
                size={"small"}
                placeholder={"Flight Number"}
                register={register("flightNumber")}
              />
            </Grid>
            <Grid item xs={5}>
              {" "}
              <InputLabel sx={{ fontWeight: 700 }}>Price</InputLabel>
              <InputField
                size="small"
                placeholder="Price"
                register={register("price", {
                  pattern: {
                    value: /^[0-9]+$/,
                    message: "Only numbers are allowed",
                  },
                })}
                error={Boolean(errors.price)}
                helperText={errors.price?.message}
                onKeyDown={(e) => {
                  if (
                    !/[0-9]/.test(e.key) &&
                    e.key !== "Backspace" &&
                    e.key !== "Tab"
                  ) {
                    e.preventDefault();
                  }
                }}
              />
            </Grid>

            <Grid item xs={5}>
              <Controller
                name="paymentType"
                control={control}
                // rules={{ required: "Please select pa type." }}
                render={({ field }) => (
                  <SelectField
                    size="small"
                    label="Payment Type *"
                    fullWidth
                    options={[
                      { id: "cash", name: "Cash" },
                      { id: "credit", name: "Credit" },
                      { id: "both", name: "Both" },
                    ]}
                    selected={field.value}
                    onSelect={(value) => field.onChange(value)}
                  />
                )}
              />
            </Grid>

            {/* Bags */}
            <Grid item xs={5}>
              <InputField
                label="How Many Bags"
                size="small"
                type="number"
                placeholder="Bags"
                inputProps={{ min: 0 }}
                register={register("bags", { min: 0 })}
              />
            </Grid>

            {/* Vehicle Category */}

            {/* Remarks */}
            <Grid item xs={5}>
              <InputField
                label={"Comment / Remarks"}
                size={"small"}
                multiline
                rows={4}
                placeholder={"Comment or Remarks"}
                register={register("remarks")}
              />
            </Grid>
          </Grid>

          {/* Submit */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-end",
              width: "85%",
              mt: 2,
            }}
          >
            <PrimaryButton
              loader={loader}
              disabled={loader}
              type={"submit"}
              title={"Submit"}
            />
          </Box>
        </Box>
      </Paper>
      <SimpleDialog
        open={openClientDialog}
        onClose={() => setOpenClientDialog(false)}
        title={"Add Client"}
      >
        <Box component="form" onSubmit={handleSubmit2(onSubmit2)}>
          <Grid container spacing={1}>
            <Grid item xs={6}>
              <InputLabel sx={{ fontWeight: 700 }}>Client Name *</InputLabel>

              <InputField
                size={"small"}
                placeholder={"Client Name"}
                error={errors2?.client_name?.message}
                register={register2("client_name", {
                  required: "Please enter Client Name",
                })}
              />
            </Grid>
            <Grid item xs={6}>
              <InputLabel sx={{ fontWeight: 700 }}>Email</InputLabel>

              <InputField
                size="small"
                placeholder="Email"
                error={errors2?.email?.message}
                register={register2("email", {
                  required: "Please enter Email",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Please enter a valid email address",
                  },
                })}
              />
            </Grid>

            <Grid item xs={6}>
              <InputLabel sx={{ fontWeight: 700 }}>Phone Number *</InputLabel>

              <InputField
                size="small"
                placeholder="Phone Number"
                error={errors2?.phoneNumber?.message}
                register={register2("phoneNumber", {
                  required: "Please enter Phone Number",
                  pattern: {
                    value: /^[0-9]+$/,
                    message: "Only numbers are allowed",
                  },
                })}
                onKeyDown={(e) => {
                  if (
                    !/[0-9]/.test(e.key) &&
                    e.key !== "Backspace" &&
                    e.key !== "Tab"
                  ) {
                    e.preventDefault();
                  }
                }}
              />
            </Grid>

            <Box
              sx={{
                display: "flex",
                justifyContent: "flex-end",
                width: "85%",
                mt: 2,
              }}
            >
              <PrimaryButton
                loader={loader}
                disabled={loader}
                type={"submit"}
                title={"Submit"}
              />
            </Box>
          </Grid>
        </Box>
      </SimpleDialog>
      <SimpleDialog
        open={openSupplierDialog}
        onClose={() => setOpenSupplierDialog(false)}
        title={"Add Supplier"}
      >
        <Box component="form" onSubmit={handleSubmit3(onSubmit3)}>
          <Grid container spacing={1}>
            <Grid item xs={6}>
              <InputLabel sx={{ fontWeight: 700 }}>Client Name *</InputLabel>

              <InputField
                size={"small"}
                placeholder={"Supplier Name"}
                error={errors3?.client_name?.message}
                register={register3("client_name", {
                  required: "Please enter Supplier Name",
                })}
              />
            </Grid>
            <Grid item xs={6}>
              <InputLabel sx={{ fontWeight: 700 }}>Email</InputLabel>

              <InputField
                size="small"
                placeholder="Email"
                error={errors3?.email?.message}
                register={register3("email", {
                  required: "Please enter Email",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Please enter a valid email address",
                  },
                })}
              />
            </Grid>

            <Grid item xs={6}>
              <InputLabel sx={{ fontWeight: 700 }}>Phone Number *</InputLabel>

              <InputField
                size="small"
                placeholder="Phone Number"
                error={errors3?.phoneNumber?.message}
                register={register3("phoneNumber", {
                  required: "Please enter Phone Number",
                  pattern: {
                    value: /^[0-9]+$/,
                    message: "Only numbers are allowed",
                  },
                })}
                onKeyDown={(e) => {
                  if (
                    !/[0-9]/.test(e.key) &&
                    e.key !== "Backspace" &&
                    e.key !== "Tab"
                  ) {
                    e.preventDefault();
                  }
                }}
              />
            </Grid>

            <Box
              sx={{
                display: "flex",
                justifyContent: "flex-end",
                width: "85%",
                mt: 2,
              }}
            >
              <PrimaryButton
                loader={loader2}
                disabled={loader2}
                type={"submit"}
                title={"Submit"}
              />
            </Box>
          </Grid>
        </Box>
      </SimpleDialog>
    </div>
  );
};

export default CreateBooking;
