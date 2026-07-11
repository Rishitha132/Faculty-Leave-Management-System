import { useNavigate } from "react-router-dom";


function Login() {

  const navigate = useNavigate();


  const handleLogin = () => {

    navigate("/faculty/dashboard");

  };


  return (

    <div className="login-page">


      <div className="login-card">


        <h1>
          🎓 Faculty Leave Management
        </h1>


        <p>
          Smart Leave Management System
        </p>



        <input
          type="email"
          placeholder="Enter Email"
        />



        <input
          type="password"
          placeholder="Enter Password"
        />



        <button onClick={handleLogin}>
          Login
        </button>



      </div>


    </div>

  );

}


export default Login;