function ApplyLeave() {

  return (

    <div className="page-container">


      <h1>
        📝 Apply Leave
      </h1>


      <p className="welcome-text">
        Submit your leave request
      </p>



      <div className="form-card">


        <label>
          Leave Type
        </label>

        <select>

          <option>
            Select Leave Type
          </option>

          <option>
            Casual Leave
          </option>

          <option>
            Medical Leave
          </option>

          <option>
            Emergency Leave
          </option>

        </select>



        <label>
          From Date
        </label>

        <input 
          type="date"
        />



        <label>
          To Date
        </label>

        <input 
          type="date"
        />



        <label>
          Reason
        </label>

        <textarea
          placeholder="Enter reason for leave"
        ></textarea>



        <button>
          Submit Leave Request
        </button>


      </div>


    </div>

  );

}


export default ApplyLeave;