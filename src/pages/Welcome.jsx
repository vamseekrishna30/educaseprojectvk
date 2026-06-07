import { useNavigate } from "react-router-dom";
import MobileFrame from "../components/MobileFrame";

function Welcome() {
  const navigate = useNavigate();

  return (
    <MobileFrame>
      <div className="welcome-page">
        <div>
          <h1>Welcome to PopX</h1>

          <p>
            Lorem ipsum dolor sit amet,
            consectetur adipiscing elit.
          </p>
        </div>

        <div>
          <button
            className="btn-primary"
            onClick={() => navigate("/register")}
          >
            Create Account
          </button>

          <button
            className="btn-secondary"
            onClick={() => navigate("/login")}
          >
            Already Registered? Login
          </button>
        </div>
      </div>
    </MobileFrame>
  );
}

export default Welcome;