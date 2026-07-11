function Timetable() {

  return (

    <div className="page-container">


      <h1>
        📅 Faculty Timetable
      </h1>


      <p className="welcome-text">
        View your weekly teaching schedule
      </p>



      <div className="table-card">


        <table>

          <thead>

            <tr>

              <th>
                Day
              </th>

              <th>
                9:00 - 10:00
              </th>

              <th>
                10:00 - 11:00
              </th>

              <th>
                11:00 - 12:00
              </th>

              <th>
                2:00 - 3:00
              </th>

            </tr>

          </thead>



          <tbody>


            <tr>

              <td>
                Monday
              </td>

              <td>
                Data Science
              </td>

              <td>
                Machine Learning
              </td>

              <td>
                DBMS
              </td>

              <td>
                Lab
              </td>

            </tr>



            <tr>

              <td>
                Tuesday
              </td>

              <td>
                Python
              </td>

              <td>
                Data Analytics
              </td>

              <td>
                Project Review
              </td>

              <td>
                Free Hour
              </td>

            </tr>



            <tr>

              <td>
                Wednesday
              </td>

              <td>
                Statistics
              </td>

              <td>
                AI
              </td>

              <td>
                DBMS
              </td>

              <td>
                Lab
              </td>

            </tr>


          </tbody>


        </table>


      </div>


    </div>

  );

}


export default Timetable;