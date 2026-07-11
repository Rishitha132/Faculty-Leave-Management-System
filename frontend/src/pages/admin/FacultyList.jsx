function FacultyList() {

  return (

    <div className="page-container">


      <h1>
        👨‍🏫 Faculty List
      </h1>


      <p className="welcome-text">
        View and manage faculty details
      </p>



      <div className="faculty-container">


        <div className="faculty-card">

          <div className="faculty-avatar">
            👨‍🏫
          </div>


          <h2>
            Faculty Name
          </h2>


          <p>
            Department: Data Science
          </p>


          <p>
            Email: faculty@example.com
          </p>


          <p>
            Status: Active
          </p>


        </div>



        <div className="faculty-card">

          <div className="faculty-avatar">
            👩‍🏫
          </div>


          <h2>
            Faculty Name
          </h2>


          <p>
            Department: Computer Science
          </p>


          <p>
            Email: faculty@example.com
          </p>


          <p>
            Status: Active
          </p>


        </div>



      </div>


    </div>

  );

}


export default FacultyList;