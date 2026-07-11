function LeaveRequests() {

  return (

    <div className="page-container">


      <h1>
        📩 Leave Requests
      </h1>


      <p className="welcome-text">
        Review and manage faculty leave applications
      </p>



      <div className="table-card">


        <table>


          <thead>

            <tr>

              <th>
                Faculty Name
              </th>

              <th>
                Leave Type
              </th>

              <th>
                Dates
              </th>

              <th>
                Status
              </th>

              <th>
                Action
              </th>

            </tr>

          </thead>



          <tbody>


            <tr>

              <td>
                Faculty A
              </td>


              <td>
                Casual Leave
              </td>


              <td>
                12-07-2026 to 14-07-2026
              </td>


              <td className="pending">
                Pending
              </td>


              <td>

                <button className="approve-btn">
                  Approve
                </button>


                <button className="reject-btn">
                  Reject
                </button>

              </td>


            </tr>



          </tbody>


        </table>


      </div>


    </div>

  );

}


export default LeaveRequests;