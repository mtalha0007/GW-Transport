import { Suspense, useEffect, useState } from "react";
import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router-dom";

import DashboardLayout from "./layouts/Dashboard";
import adminRoutes from "./layouts/Dashboard/routes/adminroutes";
import { ToasterComponent } from "./components/Toaster";
import Login from "./layouts/Dashboard/Pages/Login";
import { AuthContext } from "./Context/AuthContext";
import Home from "./layouts/Dashboard/Pages/public/Home";
import publicRoutes from "./layouts/Dashboard/routes/publicRoutes";
import { formatMinutesToTime } from "./utils";
import { ToasterContainer } from "./components/newToaster";
import { Box, CircularProgress } from "@mui/material";
import { Container } from "rsuite";

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // New loading state

  // Load user from localStorage when the app starts
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false); // Set loading to false after checking localStorage
  }, []);

  // Login function
  const login = (userData) => {
    localStorage.setItem("user", JSON.stringify(userData));
    setUser(userData);
  };

  // Logout function
  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };
  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            minHeight: "60vh" 
          }}
        >
          <CircularProgress />
        </Box>
      </Container>
    );
  }


  return (
    <Router>
      <AuthContext.Provider value={{ user, setUser, login, logout }}>
        <ToasterComponent />
        <ToasterContainer />
        <Routes>
          
          <Route path="/" element={user ? <Navigate to="/dashboard" replace /> : <Login />} />
          {user?.role == 'driver' && (

          publicRoutes.map((route) => {
                const PageComponent = route.component;
                return (
                  <Route
                    key={route.path}
                    path={route.path}
                    element={
                      <Suspense fallback={ <Box
                        sx={{
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                          minHeight: "60vh" 
                        }}
                      >
                        <CircularProgress />
                      </Box>}>
                        <PageComponent />
                      </Suspense>
                    }
                  />
                );
              })
          )}

          {/* DashboardLayout should wrap all child routes */}
          {user?.role == "admin" && (
            <Route path="/" element={<DashboardLayout />}>
              {adminRoutes.map((route) => {
                const PageComponent = route.component;
                return (
                  <Route
                    key={route.path}
                    path={route.path}
                    element={
                      <Suspense fallback={ <Box
                        sx={{
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                          minHeight: "60vh" 
                        }}
                      >
                        <CircularProgress />
                      </Box>}>
                        <PageComponent />
                      </Suspense>
                    }
                  />
                );
              })}
            </Route>
          )}

          {/* Redirect unknown routes */}
          <Route path="*" element={<Navigate to={user?.role == "admin" ? "/dashboard" : user?.role == "driver" ?  "/home" :"/"} replace />} />
        </Routes>
      </AuthContext.Provider>
    </Router>
  );
}

export default App;
