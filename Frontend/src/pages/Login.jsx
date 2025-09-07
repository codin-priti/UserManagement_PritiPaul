import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; 
import loginImage from "../assets/login.jpg";
const Login = () => {
  const [mobileNumber, setMobileNumber] = useState("");
  const [error, setError] = useState(false);
    const navigate = useNavigate(); 

  const validateMobileNumber = (number) => /^\d{10}$/.test(number);

  const handleSignIn = () => {
    if (validateMobileNumber(mobileNumber)) {
      setError(false);
      alert("Successfully signed in");
       navigate("/dashboard"); 
    } else {
      setError(true);
    }
  };

  const handleInputChange = (e) => {
    setMobileNumber(e.target.value);
    setError(false);
  };

  return (
    <>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        body {
          background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 20px;
        }

        .container {
          display: flex;
          max-width: 1000px;
          width: 100%;
          background: white;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 15px 30px rgba(0, 0, 0, 0.1);
        }

        .left-panel {
  flex: 1;
  position: relative; 
  color: white;
  padding: 40px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  border-radius: 20px;
      }


        .right-panel {
          flex: 1;
          padding: 40px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

       

        .right-panel h1 {
          font-size: 48px;
          align-items:center;
          margin-top:20px;
          margin-bottom: 10px;
          margin-left:auto;
          margin-right:auto;
          color: #FFD341;
        }

        h2 {
          font-size: 16px;
          font-weighht:400;
          line-height:24px;
          margin: 10px 0 15px;
          color: #808080;

          text-align: center;
        }

        .welcome-text {
          font-size: 48px;
          fontstyle:bold;
          font-weight:700;
          line-height: 58px;
          margin-bottom: 30px;
          text-align: center;
          color: #1F1F1F;

        }

        .form-group {
          margin-bottom: 25px;
        }

        label {
          display: block;
          margin-bottom: 8px;
          font-weight: 600;
          color: #333;
        }

        .input-with-flag {
          display: flex;
          border: 2px solid #ddd;
          border-radius: 10px;
          overflow: hidden;
        }

        .country-code {
          display: flex;
          align-items: center;
          padding: 0 15px;
          background: #f5f7fa;
          font-weight: 600;
          color: #000000ff;
        }

        input {
          flex: 1;
          border: none;
          padding: 15px;
          font-size: 16px;
          outline: none;
        }

        .sms-note {
          font-size: 12px;
          color: #808080D9;

          margin-top: 8px;
          line-height: 18px;
        }

        .divider {
          height: 1px;
          background: #eee;
          margin: 30px 0;
        }

        .sign-in-btn {
background: conic-gradient(from 3.83deg at 78% -33.67%, #FFD341 0deg, #E58D00 360deg);
          color: white;
          border: none;
          padding: 15px;
          border-radius: 10px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          width: 100%;
          transition: background 0.3s;
        }

        .sign-in-btn:hover {
          background: #f3d071ff;
        }

        .forgot-password {
          text-align: center;
          margin-top: 15px;
        }

        .forgot-password a {
color: #D18D2F;
          text-decoration: none;
          font-weight: 600;
        }

        .ladnun-info {
          text-align: center;
          margin-top: 40px;
        }

        .ladnun-info h3 {
          font-size: 52px;
          color:  #FFFFFF;
          font weight:600;
          margin-bottom: 15px;
        }

        .ladnun-info p {
          font-size: 16px;
          line-height: 26px;
          font-weight:400;
         color: var(--faded-white, #D4D4D4);
        }

        .error-message {
          color: #d32f2f;
          font-size: 14px;
          margin-top: 5px;
        }

        @media (max-width: 768px) {
          .container {
            flex-direction: column;
          }
          .left-panel,
          .right-panel {
            padding: 30px;
          }
        }
      `}</style>

      <div className="container">
    <div
      className="left-panel"
      style={{
        backgroundImage: `url(${loginImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="ladnun-info">
        <h3>Welcome to Ladnun<br />Yogshem Varsh 2026</h3>
        <p>
          Discover the heart of Jain heritage in Ladnun,
          <br />
          Connect, explore, and cherish every sacred moment.
        </p>
      </div>
    </div>


        <div className="right-panel">
                      <h1>Jai Jinendra!</h1>
          <p className="welcome-text">Welcome to Jain<br />Vishva Bharti!</p>

          <h2>Enter your mobile number to access your account</h2>

          <div className="form-group">
            <div className="input-with-flag">
              <div className="country-code">+91</div>
              <input
                type="tel"
                placeholder="Enter 10-digit mobile number"
                maxLength="10"
                value={mobileNumber}
                onChange={handleInputChange}
                onKeyDown={(e) => {
                  const allowedKeys = [
                    "Backspace", "Delete", "Tab", "Escape", "Enter",
                    "ArrowLeft", "ArrowRight", "Home", "End"
                  ];
                  if (
                    allowedKeys.includes(e.key) ||
                    (e.ctrlKey && ["a", "c", "v", "x"].includes(e.key.toLowerCase()))
                  ) {
                    return;
                  }
                  if (!/^[0-9]$/.test(e.key)) {
                    e.preventDefault();
                  }
                }}
              />
            </div>
            {error && (
              <div className="error-message">
                Please enter a valid 10-digit mobile number
              </div>
            )}
            <p className="sms-note">
              You will receive an SMS verification that may apply message and data rates.
            </p>
          </div>

          <div className="divider"></div>

          <button onClick={handleSignIn} className="sign-in-btn">
            Sign In
          </button>

          <div className="forgot-password">
            <a href="#">Forget password?</a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;
