console.log("NEW APP LOADED");

import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";

// Layouts
import FacultyLayout from "./layouts/FacultyLayout";
import AdminLayout from "./layouts/AdminLayout";

// Faculty Pages
import Dashboard from "./pages/faculty/Dashboard";
import ApplyLeave from "./pages/faculty/ApplyLeave";
import LeaveHistory from "./pages/faculty/LeaveHistory";
import Timetable from "./pages/faculty/Timetable";
import Profile from "./pages/faculty/Profile";

// Admin Pages
import AdminDashboard from "./pages/admin/Dashboard";
import LeaveRequests from "./pages/admin/LeaveRequests";
import FacultyList from "./pages/admin/FacultyList";
import AdminTimetable from "./pages/admin/Timetable";
import SubstituteAllocation from "./pages/admin/SubstituteAllocation";
import Reports from "./pages/admin/Reports";


function App() {
  return (
    <Routes>

      {/* Login */}
      <Route path="/" element={<Login />} />


      {/* Faculty Section */}
      <Route element={<FacultyLayout />}>

        <Route 
          path="/faculty/dashboard" 
          element={<Dashboard />} 
        />

        <Route 
          path="/faculty/apply-leave" 
          element={<ApplyLeave />} 
        />

        <Route 
          path="/faculty/leave-history" 
          element={<LeaveHistory />} 
        />

        <Route 
          path="/faculty/timetable" 
          element={<Timetable />} 
        />

        <Route 
          path="/faculty/profile" 
          element={<Profile />} 
        />

      </Route>



      {/* Admin Section */}
      <Route element={<AdminLayout />}>

        <Route 
          path="/admin/dashboard" 
          element={<AdminDashboard />} 
        />

        <Route 
          path="/admin/leave-requests" 
          element={<LeaveRequests />} 
        />

        <Route 
          path="/admin/faculty-list" 
          element={<FacultyList />} 
        />

        <Route 
          path="/admin/timetable" 
          element={<AdminTimetable />} 
        />

        <Route 
          path="/admin/substitute" 
          element={<SubstituteAllocation />} 
        />

        <Route 
          path="/admin/reports" 
          element={<Reports />} 
        />

      </Route>


    </Routes>
  );
}

export default App;