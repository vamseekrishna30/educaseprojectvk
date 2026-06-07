import MobileFrame from "../components/MobileFrame";
import InputField from "../components/InputField";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  return (
    <MobileFrame>
      <div className="register-page">
        <h1>
          Create your
          <br />
          PopX account
        </h1>

        <InputField
          label="Full Name*"
          placeholder="Marry Doe"
        />

        <InputField
          label="Phone Number*"
          placeholder="Marry Doe"
        />

        <InputField
          label="Email Address*"
          placeholder="Marry Doe"
        />

        <InputField
          label="Password*"
          placeholder="Marry Doe"
          type="password"
        />

        <InputField
          label="Company Name"
          placeholder="Marry Doe"
        />

        <div className="agency">
          <p>Are you an Agency?*</p>

          <div className="radio-row">
            <label>
              <input
                type="radio"
                name="agency"
                defaultChecked
              />
              Yes
            </label>

            <label>
              <input
                type="radio"
                name="agency"
              />
              No
            </label>
          </div>
        </div>

        <button
          className="btn-primary bottom-btn"
          onClick={() => navigate("/account")}
        >
          Create Account
        </button>
      </div>
    </MobileFrame>
  );
}

export default Register;