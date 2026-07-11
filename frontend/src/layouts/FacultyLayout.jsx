import { Outlet, Link } from "react-router-dom";

function FacultyLayout() {
  return (
    <div className="app-layout">

      <aside className="sidebar">

        <h2>🎓 Faculty Panel</h2>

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

      </aside>


      <main className="main-content">

        <nav className="navbar">
          <h2>Faculty Leave Management System</h2>
          <span>Welcome Faculty</span>
        </nav>


        <Outlet />

      </main>

    </div>
  );
}

export default FacultyLayout;