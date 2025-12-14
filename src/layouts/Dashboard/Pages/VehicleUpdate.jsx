import {
  Box,
  Grid,
  Typography,
  InputLabel,
  Paper,
  TextField,
  InputAdornment,
  IconButton,
} from "@mui/material";
import { PrimaryButton } from "../../../components/buttons";
import InputField from "../../../components/input";
import SelectField from "../../../components/select";
import { showPromiseToast } from "../../../components/Toaster";
import ApiServices from "../../../services/Apis";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Controller, useForm } from "react-hook-form";
import {
  ErrorToaster,
  SuccessToaster,
} from "../../../components/newToaster/index";
import {
  DatePicker,
  LocalizationProvider,
  TimePicker,
} from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import VisibilityIcon from "@mui/icons-material/Visibility";

import dayjs from "dayjs";

const CreateBooking = () => {
  const {
    register,
    handleSubmit,
    getValues,
    setValue,
    control,
    formState: { errors },
  } = useForm();
  const navigate = useNavigate();
  const [loader, setLoader] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { id } = useParams();
  const onSubmit = async (data) => {
    setLoader(true);
    let obj = {
      id: id,
      plate_number: data?.plate_number,
      make: data?.make,
      model: data?.model,
      year: data?.year,
      car_type: data?.carType?.name,
    };
    console.log(obj);
    try {
      const promise = ApiServices.UpdateVehicle(obj);
      const response = await promise;
      navigate("/vehicles");
      SuccessToaster(response?.message);
    } catch (error) {
      ErrorToaster(error);
    } finally {
      setLoader(false);
    }
  };

  const getData = async () => {
    try {
      const data = await ApiServices.GetVehicleById(id);
      setValue("carType", data?.data?.vehicle.car_type || "");
      setValue("make", data?.data?.vehicle.make || "");
      setValue("model", data?.data?.vehicle.model || "");
      setValue("plate_number", data?.data?.vehicle.plate_number || "");
      setValue("year", data?.data?.vehicle.year || "");
    } catch (error) {
      console.error("Error fetching location:", error);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <div>
      <Paper sx={{ width: "100%", boxShadow: "none", height: "auto" }}>
        <Typography variant="h4" sx={{ mb: 4, fontWeight: 500 }}>
          Update Vehicle
        </Typography>

        <Box component={"form"} onSubmit={handleSubmit(onSubmit)}>
          <Grid container mt={4} gap={2}>
            {/* Booking Reference */}
            <Grid item xs={5}>
              <InputLabel sx={{ fontWeight: 700 }}>Plate Number *</InputLabel>

              <InputField
                //   label={"Invoice *"}
                size={"small"}
                placeholder={"Plate Number"}
                error={errors?.plate_number?.message}
                register={register("plate_number", {
                  required: "Please enter Plate Number",
                })}
              />
            </Grid>

            <Grid item xs={5}>
              <InputLabel sx={{ fontWeight: 700 }}>Make *</InputLabel>

              <InputField
                size={"small"}
                placeholder={"Make"}
                error={errors?.make?.message}
                register={register("make", {
                  required: "Please enter Make.",
                })}
              />
            </Grid>
            <Grid item xs={5}>
              <InputLabel sx={{ fontWeight: 700 }}>Model *</InputLabel>
              <InputField
                size={"small"}
                placeholder={"Model"}
                error={errors?.model?.message}
                register={register("model", {
                  required: "Please enter Model.",
                })}
              />
            </Grid>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <Grid item xs={5}>
                <InputLabel sx={{ fontWeight: 700 }}>Year *</InputLabel>

                <Controller
                  name="year"
                  control={control}
                  rules={{ required: "Please select a year." }}
                  render={({ field }) => (
                    <DatePicker
                      views={["year"]}
                      openTo="year"
                      disableFuture
                      maxDate={dayjs()} 
                      value={field.value ? dayjs(field.value, "YYYY") : null}
                      onChange={(newValue) => {
                        const year = newValue
                          ? dayjs(newValue).format("YYYY")
                          : "";
                        field.onChange(year);
                      }}
                      slotProps={{
                        textField: {
                          size: "small",
                          fullWidth: true,
                          error: Boolean(errors.year),
                          helperText: errors.year?.message,
                          inputProps: { placeholder: "YYYY", readOnly: true },
                          sx: {
                            "& .MuiOutlinedInput-root": {
                              mt: 1,
                              borderRadius: "5px",
                              height: "43px",
                              "& fieldset": {
                                border: "2px solid #191d31",
                              },
                              "&:hover fieldset": {
                                borderColor: "#191d31",
                              },
                              "&.Mui-focused fieldset": {
                                borderColor: "#191d31",
                                borderWidth: "2px",
                                outline: "none",
                              },
                              "&.Mui-error fieldset": {
                                borderColor: "#191d31",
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
            <Grid item xs={5}>
              <Controller
                name="carType"
                defaultValue=""
                control={control}
                rules={{ required: "Please select Car type." }}
                render={({ field }) => (
                  <SelectField
                    size="small"
                    label="Car Type *"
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
                    error={errors?.carType?.message}
                  />
                )}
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
    </div>
  );
};

export default CreateBooking;
