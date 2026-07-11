import { Link } from "react-router-dom";
import "./Sidebar.css";

function Sidebar() {
  return (
    <div className="sidebar">

      <h2>Faculty LMS</h2>

      <Link to="/faculty/dashboard">
        🏠 Dashboard
      </Link>

      <Link to="/faculty/apply-leave">
        📝 Apply Leave
      </Link>

      <Link to="/faculty/leave-history">
        📄 Leave History
      </Link>

      <Link to="/faculty/timetable">
        📅 Timetable
      </Link>

      <Link to="/faculty/profile">
        👤 Profile
      </Link>

    </div>
  );
}

export default Sidebar;