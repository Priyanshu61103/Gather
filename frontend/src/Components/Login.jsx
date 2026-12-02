import React, { useState } from "react";
import { Link, useNavigate } from "react-router";
import { GoogleOAuthProvider, GoogleLogin } from "@react-oauth/google";
import { useDispatch, useSelector } from "react-redux";
import { setAlertButton } from "../Redux/Slice/alertButtonSlice.js";
import Alert from "./Alert";
const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailValidity, setEmailValidity] = useState("");
  const [passwordValidity, setPasswordValidity] = useState("");
  const [visibility, setVisibility] = useState(false);
  const alertButton = useSelector((state) => state.alertButton.value);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const checkValidation = () => {
    if (email.length == 0) {
      setEmailValidity("Please Give Email Address");
      return false;
    }

    if (!email.includes("@")) {
      setEmailValidity("@ is missing in email address.");
      return false;
    }

    if (email.includes("#") || email.includes("/")) {
      setEmailValidity("No Special Character other than @ is allowed");
      return false;
    }

    if (email.includes(" ")) {
      setEmailValidity("No Spaces are allowed in email address");
      return false;
    }

    if (
      !email.includes(".com") &&
      !email.includes(".in") &&
      !email.includes(".org")
    ) {
      setEmailValidity("Domain Extension is missing in Email Address");
      return false;
    }

    if (email != email.toLowerCase()) {
      setEmailValidity("No C/apital letter is allowed in email address");
      return false;
    }

    if (password.length == 0) {
      setPasswordValidity("Please Create a Password");
      return false;
    }
    if (password.length <= 8) {
      setPasswordValidity("Password should contain atleast 8 characters");
      return false;
    }

    let upperLetter = 0,
      lowerLetter = 0,
      number = 0,
      specialCharacter = 0;
    for (let i = 0; i < password.length; i++) {
      if (password[i] >= "A" && password[i] <= "Z") upperLetter++;
      else if (password[i] >= "a" && password[i] <= "z") lowerLetter++;
      else if (password[i] >= "0" && password[i] <= "9") number++;
      else specialCharacter++;
    }

    if (specialCharacter == 0) {
      setPasswordValidity("Password must contain Special Characters");
      return false;
    }
    if ((upperLetter == 0 && lowerLetter == 0) || number == 0) {
      setPasswordValidity("Password should be Alphanumeric.");
      return false;
    }

    if (upperLetter == 0) {
      setPasswordValidity("Password must contain c/apital letter");
      return false;
    }

    if (lowerLetter == 0) {
      setPasswordValidity("Password must contain small letter");
      return false;
    }

    return true;
  };

  const loginHandler = async (event) => {
    try {
      event.preventDefault();
      if (!checkValidation()) return;
      const response = await fetch(`/api/auth/login`, {
        method: "POST",
        body: JSON.stringify({ email, password }),
        headers: {
          "content-type": "application/json",
        },
        credentials: "include",
      });

      if (!response) {
        alert("No Response");
        return;
      }

      const data = await response.json();
      if (data.success) {
        localStorage.setItem("user", data.payload.username);
        localStorage.setItem("name", data.payload.full_name);
        localStorage.setItem("email", data.payload.email);
        setTimeout(() => {
          dispatch(setAlertButton(""));
          navigate("/");
        }, 5000);
        dispatch(setAlertButton("Welcome back @" + data.payload.username));
      } else {
        alert("Error");
        console.log(data.message);
        return;
      }
    } catch (error) {
      console.log(error.message);
      alert("Error Catched");
      return;
    }
  };

  const googleAuthHandler = async (event) => {
    try {
      const googleToken = event.credential;
      const response = await fetch(`/api/auth/google`, {
        method: "POST",
        body: JSON.stringify({ googleToken }),
        headers: {
          "content-type": "application/json",
        },
      });

      if (!response) {
        alert("Error....");
        return;
      }

      const data = await response.json();
      if (data.success) {
        document.cookie = `token=${data.token}`;
        localStorage.setItem("user", data.payload.username);
        localStorage.setItem("name", data.payload.full_name);
        localStorage.setItem("email", data.payload.email);
        setTimeout(() => {
          dispatch(setAlertButton(""));
          navigate("/");
        }, 5000);
        dispatch(setAlertButton("Welcome @" + data.payload.username));
      } else {
        alert("Error");
        console.log(data.message);
        return;
      }
    } catch (error) {
      console.log(error.message);
      alert("Error Catched");
      return;
    }
  };

  return (
    <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}>
      <div className="w-full max-w-sm sm:max-w-md mx-auto">
        {alertButton.payload != "" && alertButton.payload && (
          <div className="mb-3 z-20">
            <Alert />
          </div>
        )}

        <div className="w-full bg-white text-black rounded-t-xl flex justify-center px-4 sm:px-7 py-6 sm:py-9 shadow-sm">
          <div className="w-full max-w-xs sm:max-w-sm">
            <div className="text-center">
              <h1 className="font-bold text-lg sm:text-xl">Login</h1>
              <p className="text-xs sm:text-sm text-gray-400 mt-1">
                Welcome back! Please Login to continue.
              </p>
            </div>

            <div className="w-full">
              <div className="min-h-16 sm:h-20 w-full flex justify-center items-center my-2 overflow-hidden">
                <GoogleLogin
                  width="250"
                  onSuccess={googleAuthHandler}
                  onError={() => console.log("Google Error")}
                />
              </div>

              <div className="flex gap-x-3 items-center my-2">
                <div className="h-0.5 flex-1 bg-gray-200"></div>
                <p className="text-xs sm:text-sm text-gray-500 shrink-0">or</p>
                <div className="h-0.5 flex-1 bg-gray-200"></div>
              </div>

              <form
                action=""
                className="flex flex-col gap-5 sm:gap-6 mt-5 sm:mt-6 w-full"
                onSubmit={loginHandler}
              >
                <div className="w-full">
                  <label
                    htmlFor="email"
                    className="block font-semibold text-xs sm:text-sm mb-1.5"
                  >
                    Email address
                  </label>
                  <input
                    id="email"
                    type="text"
                    placeholder="Enter your email address"
                    className="w-full h-10 sm:h-11 px-3 rounded-lg text-xs sm:text-sm outline-none bg-white"
                    onChange={(event) => {
                      setEmailValidity("");
                      setEmail(event.target.value);
                    }}
                    style={
                      emailValidity == ""
                        ? { border: "2px solid gray" }
                        : { border: "2px solid red" }
                    }
                  />
                  {emailValidity != "" && (
                    <p className="text-red-500 text-xs mt-1 break-words">
                      {emailValidity}
                    </p>
                  )}
                </div>

                <div className="w-full">
                  <label
                    htmlFor="password"
                    className="block font-semibold text-xs sm:text-sm mb-1.5"
                  >
                    Password
                  </label>
                  <div
                    className="flex w-full h-10 sm:h-11 px-3 rounded-lg items-center justify-between gap-2 bg-white"
                    style={
                      passwordValidity == ""
                        ? { border: "2px solid gray" }
                        : { border: "2px solid red" }
                    }
                  >
                    {!visibility ? (
                      <input
                        id="password"
                        type="password"
                        placeholder="Enter your password"
                        className="flex-1 min-w-0 text-xs sm:text-sm outline-none bg-transparent"
                        onChange={(event) => {
                          setPasswordValidity("");
                          setPassword(event.target.value);
                        }}
                      />
                    ) : (
                      <input
                        id="password"
                        type="text"
                        placeholder="Create a password"
                        className="flex-1 min-w-0 text-xs sm:text-sm outline-none bg-transparent"
                        onChange={(event) => {
                          setPasswordValidity("");
                          setPassword(event.target.value);
                        }}
                      />
                    )}
                    <img
                      src="https://ik.imagekit.io/priyanshu61103/password-eye-icon.png"
                      alt=""
                      className="h-5 w-6 sm:h-6 sm:w-7 object-contain shrink-0 cursor-pointer"
                      onClick={() => setVisibility(!visibility)}
                    />
                  </div>
                  {passwordValidity != "" && (
                    <p className="text-red-500 text-xs mt-1 break-words">
                      {passwordValidity}
                    </p>
                  )}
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

        <div className="w-full bg-gray-100 text-black rounded-b-xl flex justify-center items-center py-3.5 px-4 text-xs sm:text-sm shadow-sm">
          <div className="flex flex-wrap justify-center items-center gap-x-1">
            <p>Don't have an account?</p>
            <Link to="/signup">
              <p className="font-semibold hover:underline">Sign up</p>
            </Link>
          </div>
        </div>
      </div>
    </GoogleOAuthProvider>
  );
};

export default Login;