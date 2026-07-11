function LeaveHistory() {

  return (

    <div className="page-container">


      <h1>
        📚 Leave History
      </h1>


      <p className="welcome-text">
        View your previous leave applications
      </p>



      <div className="table-card">


        <table>


          <thead>

            <tr>

              <th>
                Leave Type
              </th>

              <th>
                From Date
              </th>

              <th>
                To Date
              </th>

              <th>
                Status
              </th>

            </tr>

          </thead>



          <tbody>

            <tr>

              <td>
                Casual Leave
              </td>

              <td>
                10-07-2026
              </td>

              <td>
                12-07-2026
              </td>

              <td className="approved">
                Approved
              </td>

            </tr>


            <tr>

              <td>
                Medical Leave
              </td>

              <td>
                20-07-2026
              </td>

              <td>
                21-07-2026
              </td>

              <td className="pending">
                Pending
              </td>

            </tr>


          </tbody>


        </table>


      </div>


    </div>

  );

}


export default LeaveHistory;