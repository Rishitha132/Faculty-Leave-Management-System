function SubstituteAllocation() {

  return (

    <div className="page-container">


      <h1>
        🔄 Substitute Allocation
      </h1>


      <p className="welcome-text">
        Assign substitute faculty for unavailable faculty members
      </p>



      <div className="form-card">


        <label>
          Faculty on Leave
        </label>

        <select>

          <option>
            Select Faculty
          </option>

          <option>
            Faculty A
          </option>

        </select>



        <label>
          Available Substitute
        </label>

        <select>

          <option>
            Select Substitute Faculty
          </option>

          <option>
            Faculty B
          </option>

        </select>



        <label>
          Class / Subject
        </label>

        <input
          placeholder="Enter class or subject"
        />



        <button>
          Allocate Substitute
        </button>


      </div>


    </div>

  );

}


export default SubstituteAllocation;