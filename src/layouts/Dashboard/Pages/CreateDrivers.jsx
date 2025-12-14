import {
  Box,
  Grid,
  Typography,
  InputLabel,
  Paper,
  TextField,
  InputAdornment,
  IconButton,
  CircularProgress,
} from "@mui/material";
import { Close as CloseIcon } from "@mui/icons-material";
import { PrimaryButton } from "../../../components/buttons";
import InputField from "../../../components/input";
import SelectField from "../../../components/select";
import { showPromiseToast } from "../../../components/Toaster";
import ApiServices from "../../../services/Apis";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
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
import { Images } from "../../../assets/images";

const CreateBooking = () => {
  const {
    register,
    handleSubmit,
    getValues,
    setValue,
    control,
    trigger ,
    formState: { errors },
  } = useForm();
  const navigate = useNavigate();
  const [loader, setLoader] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [imgLoading, setImgLoading] = useState(false);
  const [preview, setPreview] = useState(null);
  const [images, setImages] = useState(null);
  const onSubmit = async (data) => {
    setLoader(true);
    let obj = {
      name: data?.driver_name,
      phone: data?.phoneNumber,
      eid: data?.eid_no,
      driving_license: data?.driverLicense,
      user_name: data?.userName?.trim(),
      password: data?.password,
      profile: images,
      role: "driver",
    };
    console.log(obj);
    try {
      const promise = ApiServices.CreateDriver(obj);
      const response = await promise;
      navigate("/drivers");
      SuccessToaster(response?.message);
    } catch (error) {
      ErrorToaster(error);
    } finally {
      setLoader(false);
    }
  };

  const handleUpload = async (e) => {
    setImgLoading(true);
    const formData = new FormData();
    const selectedFiles = Array.from(e.target.files);

    selectedFiles.forEach((file) => {
      formData.append("images", file);
    });

    try {
      const response = await ApiServices.uploadImage(formData);
      console.log(response);
      setImages(response?.urls[0]);
      setPreview(response?.urls[0]);
      SuccessToaster(response?.message);
    } catch (error) {
      ErrorToaster(error);
    } finally {
      setImgLoading(false);
    }
  };
  return (
    <div>
      <Paper sx={{ width: "100%", boxShadow: "none", height: "auto" }}>
        <Typography variant="h4" sx={{ mb: 4, fontWeight: 500 }}>
          Create Driver
        </Typography>

        <Box component={"form"} onSubmit={handleSubmit(onSubmit)}>
          <Grid container mt={4} gap={2}>
            {/* Booking Reference */}
            <Grid item xs={12} md={12}>
              <Typography variant="subtitle2" mb={1} textAlign="ledt">
                Profile Picture
              </Typography>

              <Box
                sx={{
                  display: "flex",
                  justifyContent: "flex-start",
                  position: "relative",
                }}
              >
                <Box
                  sx={{
                    // position: "relative",
                    width: 80,
                    height: 80,
                    borderRadius: "50%",
                    overflow: "hidden",
                    border: "2px dashed #ccc",
                    bgcolor: "#f5f5f5",
                    "&:hover .overlay": {
                      opacity: 1,
                    },
                  }}
                >
                  <Box
                    component="label"
                    htmlFor="profile-upload"
                    sx={{
                      width: "100%",
                      height: "100%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                    }}
                  >
                    {imgLoading ? (
                      <CircularProgress width="30px" height="30px" />
                    ) : (
                      <Box
                        component="img"
                        src={preview || Images.default}
                        alt="Profile"
                        sx={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          borderRadius: "50%",
                        }}
                      />
                    )}

<Box
                      className="overlay"
                      sx={{
                        position: "absolute",
                        top: 0,
                        left: 0,

                        width: "80px",

                        height: "100%",
                        bgcolor: "rgba(0, 0, 0, 0.4)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#fff",
                        opacity: 0,
                        transition: "opacity 0.3s ease",
                        fontSize: "12px",
                        borderRadius: "50%",
                      }}
                    >
                      Change
                    </Box>
                                      </Box>

                  {/* Delete Icon */}
                  {preview && (
                    <IconButton
                      size="small"
                      onClick={(e) => {
                        e.stopPropagation();
                        setPreview(null);              
                        setValue("profilePic", null);  
                        trigger("profilePic");         
                      }}
                      sx={{
                        position: "absolute",
                        top: 3,
                        // right: 3,
                        left: "62px",
                        width: "30px",
                        backgroundColor: "red",
                        color: "#fff",
                        "&:hover": { backgroundColor: "darkred" },
                        zIndex: 2,
                      }}
                    >
                      <CloseIcon fontSize="small" />
                    </IconButton>
                  )}
                </Box>

                <input
                  id="profile-upload"
                  type="file"
                  accept="image/*"
                  hidden
                  {...register("profilePic", {
                    validate: (value) => value?.length > 0 || "Image is required",
                    onChange: (e) => handleUpload(e),
                  })}
                />
              </Box>
              {errors.profilePic && (
                <Typography variant="caption" color="error" mt={0.5}>
                  {errors.profilePic.message}
                </Typography>
              )}
            </Grid>
            <Grid item xs={5}>
              <InputLabel sx={{ fontWeight: 700 }}>Driver Name *</InputLabel>

              <InputField
                //   label={"Invoice *"}
                size={"small"}
                placeholder={"Driver Name"}
                error={errors?.driver_name?.message}
                register={register("driver_name", {
                  required: "Please enter Driver Name",
                })}
              />
            </Grid>
            <Grid item xs={5}>
              <InputLabel sx={{ fontWeight: 700 }}>Phone Number *</InputLabel>

              <InputField
                size="small"
                placeholder="Phone Number"
                error={errors?.phoneNumber?.message}
                register={register("phoneNumber", {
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

            {/* Booking Type */}

            {/* Client Name */}
            <Grid item xs={5}>
              <InputLabel sx={{ fontWeight: 700 }}>EID No</InputLabel>

              <InputField
                //   label={"Eid No *"}
                size={"small"}
                placeholder={"EID No"}
                error={errors?.eid_no?.message}
                register={register("eid_no")}
              />
            </Grid>
            <Grid item xs={5}>
              <InputLabel sx={{ fontWeight: 700 }}>Driver License</InputLabel>

              <InputField
                //   label={"Eid No *"}
                size={"small"}
                placeholder={"Driver License"}
                error={errors?.driverLicense?.message}
                register={register("driverLicense")}
              />
            </Grid>

            {/* Passenger Name */}
            <Grid item xs={5}>
              <InputLabel sx={{ fontWeight: 700 }}>User Name *</InputLabel>

              <InputField
                //   label={"Passenger Name *"}
                size={"small"}
                placeholder={"User Name"}
                error={errors?.userName?.message}
                register={register("userName", {
                  required: "Please enter User Name.",
                })}
              />
            </Grid>
            <Grid item xs={5}>
              <InputLabel sx={{ fontWeight: 700 }}>Password *</InputLabel>

              <TextField
                size="small"
                fullWidth
                placeholder="Password"
                type={showPassword ? "text" : "password"}
                {...register("password", {
                  required: "Password is required",
                })}
                error={!!errors.password}
                helperText={errors.password ? errors.password.message : ""}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowPassword(!showPassword)}
                        edge="end"
                        sx={{
                          ":focus": { outline: "none !important" },
                        }}
                      >
                        {showPassword ? (
                          <VisibilityIcon
                            sx={{ color: "#0F172A", fontSize: 20 }}
                          />
                        ) : (
                          <VisibilityOffIcon
                            sx={{ color: "#0F172A", fontSize: 20 }}
                          />
                        )}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
                sx={{
                  mt: 1,
                  "& .MuiOutlinedInput-root": {
                    height: "43px",
                    borderRadius: "5px",
                    "& fieldset": { border: "2px solid #191d31" },
                    "&:hover fieldset": { border: "2px solid #191d31" },
                    "&.Mui-focused fieldset": {
                      border: "2px solid #191d31 !important",
                    },
                  },
                }}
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
