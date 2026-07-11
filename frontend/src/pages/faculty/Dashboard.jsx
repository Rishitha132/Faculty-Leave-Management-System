function Dashboard() {

  return (

    <div className="dashboard-container">


      <h1>
        Faculty Dashboard
      </h1>


      <p className="welcome-text">
        Welcome to Faculty Leave Management System
      </p>



      <div className="card-container">


        <div className="dashboard-card">

          <h2>
            📝 Apply Leave
          </h2>

          <p>
            Submit your leave requests easily.
          </p>

        </div>



        <div className="dashboard-card">

          <h2>
            📚 Leave History
          </h2>

          <p>
            View your previous leave applications.
          </p>

        </div>



        <div className="dashboard-card">

          <h2>
            📅 Timetable
          </h2>

          <p>
            Check your teaching schedule.
          </p>

        </div>



        <div className="dashboard-card">

          <h2>
            👤 Profile
          </h2>

          <p>
            Manage your faculty profile details.
          </p>

        </div>


      </div>


    </div>

  );

}


export default Dashboard;