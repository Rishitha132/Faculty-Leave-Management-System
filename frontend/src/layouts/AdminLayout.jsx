import { Outlet, Link } from "react-router-dom";

function AdminLayout() {

  return (

    <div className="app-layout">


      <aside className="sidebar admin-sidebar">


        <h2>⚙️ Admin Panel</h2>


        <Link to="/admin/dashboard">
          🏠 Dashboard
        </Link>


        <Link to="/admin/leave-requests">
          📩 Leave Requests
        </Link>


        <Link to="/admin/faculty-list">
          👨‍🏫 Faculty List
        </Link>


        <Link to="/admin/timetable">
          📅 Timetable
        </Link>


        <Link to="/admin/substitute">
          🔄 Substitute Allocation
        </Link>


        <Link to="/admin/reports">
          📊 Reports
        </Link>


      </aside>



      <main className="main-content">


        <nav className="navbar">

          <h2>
            Faculty Leave Management System
          </h2>


          <span>
            Admin
          </span>


        </nav>


        <Outlet />


      </main>


    </div>

  );

}


export default AdminLayout;