import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const handleLogin = () => {
    localStorage.setItem("auth", true);
    navigate("/add");
  };

  return (
    <div className="container mt-3">
      <h2>Login</h2>
      <p>Click login to access restricted pages.</p>
      <button className="btn btn-primary" onClick={handleLogin}>Login</button>
    </div>
  );
};

export default Login;
