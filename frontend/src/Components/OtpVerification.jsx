import React, { useState } from "react";
import OTPInput from "react-otp-input";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router";
import { useNavigate } from "react-router";
import Loader from "./Loader";

const OtpVerification = () => {
  const [otp, setOtp] = useState();
  const navigate = useNavigate();
  const location = useLocation();
  const userData = location.state;
  const dispatch = useDispatch();
  const accountCreationHandler = async () => {
    try {
      const email = userData.email;
      const password = userData.password;
      const data = {
        email,
        password,
        otp,
      };
      const response = await fetch(`/api/auth/signup`, {
        method: "POST",
        body: JSON.stringify(data),
        headers: {
          "content-type": "application/json",
        },
        credentials: "include",
      });

      if (!response) {
        return;
      }

      const info = await response.json();
      if (info.success) {
        document.cookie = `token=,${info.token}`;
        localStorage.setItem("user", info.payload.username);
        localStorage.setItem("name", info.payload.full_name);
        localStorage.setItem("email", info.payload.email);
        alert(
          "@" +
            info.payload.username +
            " you have successfully created your account. Please Login in to access Gather.",
        );
        navigate("/signin");
        return;
      }
      console.log(info.message);
      if (info.message == "Otp Didn't Match") alert(info.message);
      else alert("Internal Server Error");
    } catch (error) {
      console.log(error.message);
      alert("Internal Server Error");
    }
  };

  const otpChecker = (event) => {
    try {
      event.preventDefault();
      accountCreationHandler();
    } catch (error) {
      alert(error.message);
      return;
    }
  };
  return (
    <div className="min-h-screen w-full overflow-x-hidden flex justify-center items-center bg-neutral-700 px-3 sm:px-6 py-8">
      <div className="w-full max-w-sm sm:max-w-md bg-white text-black rounded-xl flex justify-center px-4 sm:px-7 py-7 sm:py-10 shadow-lg">
        <div className="w-full max-w-xs sm:max-w-sm">
          <div className="text-center">
            <h1 className="font-bold text-lg sm:text-xl">Verification</h1>
            <p className="text-xs sm:text-sm text-gray-400 mt-1">
              Please give otp to verify your account
            </p>
          </div>
          <div className="w-full">
            <form
              action=""
              className="flex flex-col gap-6 sm:gap-8 items-center mt-6 sm:mt-8 w-full"
              onSubmit={otpChecker}
            >
              <div className="w-full flex flex-col items-center">
                <label
                  htmlFor="otp-input"
                  className="self-start font-semibold text-xs sm:text-sm mb-2"
                >
                  Otp
                </label>
                <div className="w-full flex justify-center overflow-x-auto py-1">
                  <OTPInput
                    value={otp}
                    onChange={setOtp}
                    renderSeparator={
                      <span className="mx-1 sm:mx-1.5 text-gray-400 font-semibold shrink-0">
                        -
                      </span>
                    }
                    inputStyle={{
                      border: "2px solid gray",
                      borderRadius: "10px",
                      height: "42px",
                      width: "36px",
                      color: "black",
                      fontWeight: "600",
                      outline: "0",
                    }}
                    numInputs={6}
                    renderInput={(props) => (
                      <input
                        {...props}
                        className="text-center text-sm sm:text-base shrink-0"
                      />
                    )}
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full h-10 sm:h-11 px-4 bg-black hover:bg-neutral-800 rounded-lg flex justify-center items-center text-xs sm:text-sm font-semibold text-white cursor-pointer shrink-0"
              >
                Continue
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OtpVerification;