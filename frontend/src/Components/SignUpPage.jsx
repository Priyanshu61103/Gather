import React, { useState } from "react";
import { Link, useNavigate } from "react-router";
import { GoogleOAuthProvider, GoogleLogin } from "@react-oauth/google";
import Loader from "./Loader.jsx";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
const SignUpPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailValidity, setEmailValidity] = useState("");
  const [passwordValidity, setPasswordValidity] = useState("");
  const [visibility, setVisibility] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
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
  const signUpHandler = async (event) => {
    try {
      event.preventDefault();
      if (!checkValidation()) return;

      const userData = { email: email, password: password };
      console.log(userData);
      const response = await fetch(
        `/api/otp-creation`,
        {
          method: "POST",
          body: JSON.stringify(userData),
          headers: {
            "content-type": "application/json",
          },
          credentials: "include",
        },
      );
      if (!response.ok) {
        return;
      }
      const data = await response.json();
      if (!data.success) {
        toast.error("ERROR");
        return;
      }
      toast.success("Otp Sent to Given Email Address");
      navigate("/otp-verification-page", { state: userData });
      return;
    } catch (error) {
      toast.error(error.message);
      return;
    }
  };

  const googleAuthHandler = async (event) => {
    try {
      const googleToken = event.credential;
      const response = await fetch(
        `/api/auth/google`,
        {
          method: "POST",
          body: JSON.stringify({ googleToken }),
          headers: {
            "content-type": "application/json",
          },
        },
      );

      if (!response.ok) {
        toast.error("Error....");
        return;
      }

      const data = await response.json();
      if (data.success) {
        localStorage.setItem("user", data.payload.username);
        localStorage.setItem("name", data.payload.full_name);
        localStorage.setItem("email", data.payload.email);
        toast.success(
          "@" +
            data.payload.username +
            " you have successfully created your account. Please Login in to access Gather.",
        );
        navigate("/signin");
      } else {
        toast.error("Error");
        console.log(data.message);
        return;
      }
    } catch (error) {
      console.log(error.message);
      toast.error("Error Catched");
      return;
    }
  };

  return (
    <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}>
      <div className="min-h-screen w-full overflow-x-hidden flex justify-center items-center bg-neutral-500 px-4 py-8">
        <div className="w-full max-w-[384px]">
          <div className="w-full bg-white text-black rounded-t-xl px-5 sm:px-8 py-7 lg:py-10 shadow-md">
            <div className="w-full">
              <div className="text-center">
                <h1 className="font-bold text-base lg:text-lg">
                  Create your account
                </h1>
                <p className="text-xs lg:text-sm text-gray-400 mt-1">
                  Welcome! Please Fill the details to get started.
                </p>
              </div>
              <div>
                <div className="py-4 w-full flex justify-center items-center overflow-hidden">
                  <GoogleLogin
                    width="250"
                    onSuccess={googleAuthHandler}
                    onError={() => console.log("Google Error")}
                  />
                </div>

                <div className="flex gap-x-3 sm:gap-x-4 justify-center items-center">
                  <div className="h-0.5 flex-1 bg-gray-100"></div>
                  <p className="text-xs sm:text-sm text-gray-500">or</p>
                  <div className="h-0.5 flex-1 bg-gray-100"></div>
                </div>
                <form
                  action=""
                  className="flex flex-col gap-5 sm:gap-6 mt-6 sm:mt-8 w-full"
                  onSubmit={signUpHandler}
                >
                  <div className="w-full">
                    <h1
                      htmlFor="email"
                      className="font-semibold text-xs lg:text-sm mb-1"
                    >
                      Email address
                    </h1>
                    <input
                      type="text"
                      placeholder="Enter your email address"
                      className="w-full border-2 p-2 rounded-lg placeholder:text-xs lg:text-sm outline-none border-gray-200"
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
                      <p className="text-xs sm:text-sm text-red-500 mt-1 break-words">
                        {emailValidity}
                      </p>
                    )}
                  </div>

                  <div className="w-full">
                    <h1
                      htmlFor="email"
                      className="font-semibold text-xs lg:text-sm mb-1"
                    >
                      Password
                    </h1>
                    <div
                      className="flex w-full border-2 p-2 rounded-lg border-gray-200 justify-between items-center gap-2"
                      style={
                        passwordValidity == ""
                          ? { border: "2px solid gray" }
                          : { border: "2px solid red" }
                      }
                    >
                      {!visibility ? (
                        <input
                          type="password"
                          placeholder="Enter your password"
                          className="w-full min-w-0 outline-none placeholder:text-xs lg:text-sm"
                          onChange={(event) => {
                            setPasswordValidity("");
                            setPassword(event.target.value);
                          }}
                        />
                      ) : (
                        <input
                          type="text"
                          placeholder="Create a password"
                          className="w-full min-w-0 outline-none placeholder:text-xs lg:text-sm"
                          onChange={(event) => {
                            setPasswordValidity("");
                            setPassword(event.target.value);
                          }}
                        />
                      )}
                      <img
                        src="https://ik.imagekit.io/priyanshu61103/password-eye-icon.png"
                        alt=""
                        className="h-5 w-6 sm:h-6 sm:w-7 shrink-0 cursor-pointer"
                        onClick={() => setVisibility(!visibility)}
                      />
                    </div>
                    {passwordValidity != "" && (
                      <p className="text-xs sm:text-sm text-red-500 mt-1 break-words">
                        {passwordValidity}
                      </p>
                    )}
                  </div>

                  <button className="w-full p-2.5 bg-black rounded-lg flex justify-center text-sm lg:text-base items-center font-semibold text-white cursor-pointer">
                    Continue
                  </button>
                </form>
              </div>
            </div>
          </div>

          <div className="w-full bg-gray-100 text-black rounded-b-xl flex text-sm shadow-md">
            <div className="min-h-12 py-2 px-4 w-full flex flex-wrap justify-center items-center gap-x-1 text-xs sm:text-sm">
              <p>Already have an account?</p>
              <Link to="/">
                <p className="font-semibold">Login</p>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </GoogleOAuthProvider>
  );
};

export default SignUpPage;