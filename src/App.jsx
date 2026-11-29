import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";

import UserDashboard from "./pages/UserDashboard";
import MyBookings from "./pages/MyBookings";
import BillingHistory from "./pages/BillingHistory";
import Profile from "./pages/Profile";

import AdminDashboard from "./pages/AdminDashboard";
import AdminParking from "./pages/AdminParking";
import AdminBookings from "./pages/AdminBookings";
import AdminAnalytics from "./pages/AdminAnalytics";

import UserLayout from "./components/UserLayout";
import AdminLayout from "./components/AdminLayout";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        {/* USER */}
        <Route
          element={
            <ProtectedRoute role="USER">
              <UserLayout />
            </ProtectedRoute>
          }
        >

          <Route
            path="/dashboard"
            element={<UserDashboard />}
          />

          <Route
            path="/bookings"
            element={<MyBookings />}
          />

          <Route
            path="/billing"
            element={<BillingHistory />}
          />

          <Route
            path="/profile"
            element={<Profile />}
          />

        </Route>

        {/* ADMIN */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute role="ADMIN">
              <AdminLayout />
            </ProtectedRoute>
          }
        >

          <Route
            index
            element={<AdminDashboard />}
          />

          <Route
            path="parking"
            element={<AdminParking />}
          />

          <Route
            path="bookings"
            element={<AdminBookings />}
          />

          <Route
            path="analytics"
            element={<AdminAnalytics />}
          />

        </Route>

      </Routes>

    </BrowserRouter>
  );
}

export default App;