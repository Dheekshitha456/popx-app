import { Link } from "react-router-dom";

function Welcome() {
  return (
    <div className="mobile-container">
      <div style={{marginTop:"500px"}}>
        <h2>Welcome to PopX</h2>

        <p style={{marginTop:"10px", color:"gray"}}>
          Lorem ipsum dolor sit amet,
          consectetur adipiscing elit.
        </p>

        <Link to="/register">
          <button
            style={{
              width:"100%",
              marginTop:"20px",
              background:"#6c25ff",
              color:"white",
              border:"none",
              padding:"12px",
              borderRadius:"6px"
            }}
          >
            Create Account
          </button>
        </Link>

        <Link to="/login">
          <button
            style={{
              width:"100%",
              marginTop:"10px",
              background:"#cebafb",
              border:"none",
              padding:"12px",
              borderRadius:"6px"
            }}
          >
            Already Registered? Login
          </button>
        </Link>
      </div>
    </div>
  );
}

export default Welcome;