import MobileFrame from "../components/MobileFrame";

function Account() {
  return (
    <MobileFrame>
      <div className="account-page">
        <h2>Account Settings</h2>

        <div className="profile-card">
          <img
            src="https://i.pravatar.cc/150?img=5"
            alt="profile"
          />

          <div>
            <h4>Marry Doe</h4>
            <p>MarryDoe@gmail.com</p>
          </div>
        </div>

        <p className="bio">
          Lorem Ipsum Dolor Sit Amet,
          Consetetur Sadipscing Elitr,
          Sed Diam Nonumy Eirmod Tempor
          Invidunt Ut Labore Et Dolore
          Magna Aliquyam Erat, Sed Diam.
        </p>
      </div>
    </MobileFrame>
  );
}

export default Account;