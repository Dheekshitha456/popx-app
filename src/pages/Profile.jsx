
import { useLocation } from "react-router-dom";

function Profile() {
  const location = useLocation();

  const fullName = location.state?.fullName || "Marry Doe";
  const email = location.state?.email || "marrydoe@gmail.com";

  return (
    <div className="mobile-container">
      <div
        style={{
          backgroundColor: "#fff",
          padding: "15px",
          fontSize: "20px",
          fontWeight: "bold",
          borderBottom: "1px solid #ddd",
        }}
      >
        Account Settings
      </div>

      <div style={{ padding: "20px" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            marginBottom: "20px",
          }}
        >
          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            alt="Profile"
            style={{
              width: "80px",
              height: "80px",
              borderRadius: "50%",
              marginRight: "15px",
            }}
          />

          <div>
            <h3 style={{ margin: "0" }}>{fullName}</h3>
            <p style={{ margin: "5px 0", color: "#555" }}>
              {email}
            </p>
          </div>
        </div>

        <p
          style={{
            color: "#555",
            lineHeight: "1.6",
            fontSize: "14px",
            marginTop: "20px",
          }}
        >
          Hello {fullName}, welcome to your PopX account.
  Use this page to review and update your profile information,
  company details, and notification preferences.
  Keeping your information up to date helps your team
  collaborate more effectively.
        </p>
      </div>
    </div>
  );
}

export default Profile;