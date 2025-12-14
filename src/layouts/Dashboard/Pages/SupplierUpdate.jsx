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
import { PrimaryButton } from "../../../components/buttons";
import InputField from "../../../components/input";
import SelectField from "../../../components/select";
import { showPromiseToast } from "../../../components/Toaster";
import ApiServices from "../../../services/Apis";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Controller, useForm } from "react-hook-form";
import {
  
  Close as CloseIcon,
} from "@mui/icons-material";
import {
  DatePicker,
  LocalizationProvider,
  TimePicker,
} from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { ErrorToaster, SuccessToaster } from "../../../components/newToaster";
import { Images } from "../../../assets/images";

const UpdateDriver = () => {
  const {
    register,
    handleSubmit,
    getValues,
    setValue,
    control,
    trigger,
    formState: { errors },
  } = useForm();
  const navigate = useNavigate();
  const [loader, setLoader] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [imgLoading, setImgLoading] = useState(false);
  const [preview, setPreview] = useState(null);
  const [images, setImages] = useState(null);
  const { id } = useParams();

  const onSubmit = async (data) => {
    setLoader(true);
    let obj = {
      id: id,
      name: data?.client_name,
      phone: data?.phoneNumber,
      email: data?.email,
      // driving_license: data?.driverLicense,
      // user_name: data?.userName,
      // profile: images,
      
    };
    console.log(obj);
    try {
      const promise = ApiServices.UpdateSupplier(id ,obj);
      const response = await promise;

      SuccessToaster(response?.message);

      navigate("/suplliers");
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

  const getData = async () => {
    const obj = {
      id: id,
    };
    try {
      const data = await ApiServices.getSupplierById(id);
      setValue("client_name", data?.data?.supplier.name || "");
      setValue("email", data?.data?.supplier.email || "");
      setValue("phoneNumber", data?.data?.supplier.phone || "");
      
      // setPreview(data?.data?.agent.profile);

      // setImages(data?.data?.agent.profile || null);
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
          Update Suplliers
        </Typography>

        <Box component={"form"} onSubmit={handleSubmit(onSubmit)}>
          <Grid container mt={4} gap={2}>
            {/* Booking Reference */}
            {/* <Grid item xs={12} md={12} >
                <Typography variant="subtitle2" mb={1} textAlign="ledt">
                  Profile Picture
                </Typography>

                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "flex-start",
                    position:'relative'
                  }}
                >
                  <Box
                    sx={{
                      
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
                        <CircularProgress
                          width="30px"
                          height="30px"
                         
                        />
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
                      validate: (value) => value != null || "Image is required",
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
            </Grid> */}


<Grid item xs={5}>
              <InputLabel sx={{ fontWeight: 700 }}> Name *</InputLabel>

              <InputField
                size={"small"}
                placeholder={"Client Name"}
                error={errors?.client_name?.message}
                register={register("client_name", {
                  required: "Please enter Client Name",
                })}
              />
            </Grid>
            <Grid item xs={5}>
              <InputLabel sx={{ fontWeight: 700 }}>Email</InputLabel>

              <InputField
                size="small"
                placeholder="Email"
                error={errors?.email?.message}
                register={register("email", {
                  required: "Please enter Email",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Please enter a valid email address",
                  },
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

           
            {/* <Grid item xs={5}>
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
            </Grid> */}

            {/* <Grid item xs={5}>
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
            </Grid> */}
            {/* <Grid item xs={5}>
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
            </Grid> */}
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

export default UpdateDriver;
