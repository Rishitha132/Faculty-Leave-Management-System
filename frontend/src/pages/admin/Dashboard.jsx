function AdminDashboard() {

  return (

    <div className="dashboard-container">


      <h1>
        Admin Dashboard
      </h1>

      <p className="welcome-text">
        Manage faculty leaves, schedules and approvals efficiently.
      </p>



      <div className="card-container">


        <div className="dashboard-card">
          <h2>👨‍🏫 Faculty</h2>
          <p>
            Manage faculty information
          </p>
        </div>



        <div className="dashboard-card">
          <h2>📩 Leave Requests</h2>
          <p>
            Review and manage leave applications
          </p>
        </div>



        <div className="dashboard-card">
          <h2>📅 Timetable</h2>
          <p>
            Manage faculty schedules
          </p>
        </div>



        <div className="dashboard-card">
          <h2>📊 Reports</h2>
          <p>
            View leave reports and analytics
          </p>
        </div>


      </div>


    </div>

  );

}


export default AdminDashboard;