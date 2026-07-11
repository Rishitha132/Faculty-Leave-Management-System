function Timetable() {

  return (

    <div className="page-container">


      <h1>
        📅 Admin Timetable Management
      </h1>


      <p className="welcome-text">
        Manage faculty teaching schedules
      </p>



      <div className="table-card">


        <table>


          <thead>

            <tr>

              <th>
                Faculty
              </th>

              <th>
                Monday
              </th>

              <th>
                Tuesday
              </th>

              <th>
                Wednesday
              </th>

              <th>
                Thursday
              </th>

              <th>
                Friday
              </th>

            </tr>

          </thead>



          <tbody>


            <tr>

              <td>
                Faculty A
              </td>

              <td>
                DS
              </td>

              <td>
                ML
              </td>

              <td>
                DBMS
              </td>

              <td>
                AI
              </td>

              <td>
                Lab
              </td>

            </tr>



            <tr>

              <td>
                Faculty B
              </td>

              <td>
                Python
              </td>

              <td>
                Statistics
              </td>

              <td>
                Data Analytics
              </td>

              <td>
                Project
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