"use client"

import {
  Box,
  CardMedia,
  Button,
  IconButton,
  CircularProgress,
  Paper,
  TextField,
  InputAdornment,
  Typography,
  Container,
  Fade,
} from "@mui/material"

import { useForm } from "react-hook-form"

import { Visibility, VisibilityOff } from "@mui/icons-material"



import { useContext, useEffect, useState } from "react"
import { Images } from "../../../assets/images"
import ApiServices from "../../../services/Apis"
import { AuthContext } from "../../../Context/AuthContext"
import { ErrorToaster, SuccessToaster } from "../../../components/newToaster"
import { useNavigate } from "react-router-dom"

function Login() {
  const [isVisible, setIsVisible] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [emailConfirmation, setEmailConfirmation] = useState(false)
  const [emailError, setEmailError] = useState(false)
  const [otpError, setOtpError] = useState(false)
  const [otpEnable, setOtpEnable] = useState(false)
  const [loginState, setLoginState] = useState(true)
  const [otp, setOtp] = useState("")
  const [otpToken, setOtpToken] = useState(false)
  const [updatePassword, setUpdatePassword] = useState(false)
  const [confirmPassword, setConfirmPassword] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showPassword2, setShowPassword2] = useState(false)
  const [newloader, setNewloader] = useState(false)

  const { user, setUser } = useContext(AuthContext)
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm()
  const {
    register: register3,
    handleSubmit: handleSubmit3,
    setValue: setValue3,
    getValues: getValues3,
    reset: reset3,
    formState: { errors: errors3 },
  } = useForm()

  const {
    register: register4,
    handleSubmit: handleSubmit4,
    setValue: setValue4,
    getValues: getValues4,
    reset: reset4,
    formState: { errors: errors4 },
  } = useForm()

  const [timer, setTimer] = useState(10)

  useEffect(() => {
    let interval
    if (timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1)
      }, 1000)
    } else {
      clearInterval(interval)
    }
    return () => clearInterval(interval)
  }, [timer])

  const navigate = useNavigate()

  const submit = async (formData) => {
    setIsLoading(true)
    const obj = {
      user_name: formData.username,
      password: formData.password,
    }
    try {
      const result = await ApiServices.Login(obj)
      console.log(result)

      setUser(result?.data?.user)
      localStorage.setItem("user", JSON.stringify(result?.data?.user))
      SuccessToaster(result.message)
      if (result?.data?.user?.role == "admin") {
        navigate("/dashboard")
      } else {
        navigate("/home")
      }
    } catch (error) {
      ErrorToaster(error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Box
    sx={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    //   backgroundColor: "#0A1B33",




      
      position: "relative",
      "&::before": {
        content: '""',
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        background: "rgba(3, 9, 26, 0.2)",
        backdropFilter: "blur(10px)",
        zIndex: 1,
      },
    }}
  >
    <Container maxWidth="sm" sx={{ position: "relative", zIndex: 2 }}>
      <Fade in={true} timeout={800}>
        <Paper
          elevation={24}
          sx={{
            padding: { xs: 4, sm: 6, md: 8 },
            borderRadius: 4,
            background: "rgba(255, 255, 255, 0.98)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(3, 9, 26, 0.1)",
            boxShadow: "0 25px 50px -12px rgba(3, 9, 26, 0.4)",
            textAlign: "center",
            maxWidth: 480,
            margin: "0 auto",
          }}
        >
          {/* Logo Section */}
          <Box sx={{ mb: 4 }}>
            <CardMedia
              component="img"
              src={Images.colorLogo}
              alt="logo"
              sx={{
                width: 120,
                height: 120,
                borderRadius: "50%",
                objectFit: "contain",
                margin: "0 auto",
                boxShadow: "0 8px 32px rgba(3, 9, 26, 0.2)",
                border: "3px solid rgba(3, 9, 26, 0.1)",
              }}
            />
            <Typography
              variant="h4"
              component="h1"
              sx={{
                mt: 3,
                mb: 1,
                fontWeight: 700,
                background: `linear-gradient(135deg, #03091A 0%, #1a1a2e 50%, #2d3748 100%)`,
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                fontSize: { xs: "1.75rem", sm: "2.125rem" },
              }}
            >
              Welcome Back
            </Typography>
            <Typography
              variant="body1"
              sx={{
                fontSize: "1.1rem",
                fontWeight: 400,
                color: "#03091A",
                opacity: 0.8,
              }}
            >
              Sign in to your account
            </Typography>
          </Box>

          {loginState && (
            <Box component="form" onSubmit={handleSubmit(submit)} sx={{ mt: 4 }}>
              <TextField
                label="Username"
                type="text"
                variant="outlined"
                fullWidth
                sx={{
                  mb: 3,
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 2,
                    backgroundColor: "rgba(255, 255, 255, 0.9)",
                    transition: "all 0.3s ease",
                    "&:hover": {
                      backgroundColor: "rgba(255, 255, 255, 1)",
                      "& .MuiOutlinedInput-notchedOutline": {
                        borderColor: "#03091A",
                      },
                    },
                    "&.Mui-focused": {
                      backgroundColor: "rgba(255, 255, 255, 1)",
                      "& .MuiOutlinedInput-notchedOutline": {
                        borderColor: "#03091A",
                        borderWidth: 2,
                      },
                    },
                  },
                  "& .MuiInputLabel-root": {
                    fontWeight: 500,
                    color: "#03091A",
                    opacity: 0.7,
                    "&.Mui-focused": {
                      color: "#03091A",
                    },
                  },
                }}
                {...register("username", {
                  required: "Username is required",
                })}
                error={!!errors.username}
                helperText={errors.username ? errors.username.message : ""}
              />

              <TextField
                label="Password"
                type={isVisible ? "text" : "password"}
                variant="outlined"
                fullWidth
                {...register("password", { required: "Password is required" })}
                error={!!errors.password}
                helperText={errors.password ? errors.password.message : ""}
                sx={{
                  mb: 4,
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 2,
                    backgroundColor: "rgba(255, 255, 255, 0.9)",
                    transition: "all 0.3s ease",
                    "&:hover": {
                      backgroundColor: "rgba(255, 255, 255, 1)",
                      "& .MuiOutlinedInput-notchedOutline": {
                        borderColor: "#03091A",
                      },
                    },
                    "&.Mui-focused": {
                      backgroundColor: "rgba(255, 255, 255, 1)",
                      "& .MuiOutlinedInput-notchedOutline": {
                        borderColor: "#03091A",
                        borderWidth: 2,
                      },
                    },
                  },
                  "& .MuiInputLabel-root": {
                    fontWeight: 500,
                    color: "#03091A",
                    opacity: 0.7,
                    "&.Mui-focused": {
                      color: "#03091A",
                    },
                  },
                }}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setIsVisible(!isVisible)}
                        edge="end"
                        sx={{
                          color: "#03091A",
                          transition: "all 0.2s ease",
                          "&:hover": {
                            backgroundColor: "rgba(3, 9, 26, 0.1)",
                            transform: "scale(1.1)",
                          },
                        }}
                      >
                        {isVisible ? (
                          <VisibilityOff sx={{ fontSize: "1.25rem" }} />
                        ) : (
                          <Visibility sx={{ fontSize: "1.25rem" }} />
                        )}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />

              <Button
                type="submit"
                fullWidth
                variant="contained"
                disabled={isLoading}
                sx={{
                  py: 2,
                  px: 4,
                  borderRadius: 2,
                  fontSize: "1.1rem",
                  fontWeight: 600,
                  textTransform: "none",
                  background: `linear-gradient(135deg, #03091A 0%, #1a1a2e 50%, #2d3748 100%)`,
                  boxShadow: "0 8px 32px rgba(3, 9, 26, 0.4)",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    background: `linear-gradient(135deg, #020817 0%, #151729 50%, #252a3d 100%)`,
                    boxShadow: "0 12px 40px rgba(3, 9, 26, 0.5)",
                    transform: "translateY(-2px)",
                  },
                  "&:active": {
                    transform: "translateY(0px)",
                  },
                  "&.Mui-disabled": {
                    background: `linear-gradient(135deg, #03091A 0%, #1a1a2e 50%, #2d3748 100%)`,
                    opacity: 0.7,
                    color: "white",
                  },
                }}
              >
                {isLoading ? (
                  <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                    <CircularProgress
                      size={24}
                      sx={{
                        color: "white",
                      }}
                    />
                    <Typography variant="button" sx={{ color: "white" }}>
                      Signing In...
                    </Typography>
                  </Box>
                ) : (
                  "Sign In"
                )}
              </Button>
            </Box>
          )}
        </Paper>
      </Fade>
    </Container>
  </Box>
  )
}

export default Login
