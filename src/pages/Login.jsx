import MobileFrame from "../components/MobileFrame";
import InputField from "../components/InputField";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  return (
    <MobileFrame>
      <div className="page-content">
        <h1>
          Signin to your
          <br />
          PopX account
        </h1>

        <p>
          Lorem ipsum dolor sit amet,
          consectetur adipiscing elit.
        </p>

        <InputField
          label="Email Address"
          placeholder="Enter email address"
        />

        <InputField
          label="Password"
          placeholder="Enter password"
          type="password"
        />

        <button
          className="btn-disabled"
          onClick={() => navigate("/account")}
        >
          Login
        </button>
      </div>
    </MobileFrame>
  );
}

export default Login;