import React, { useEffect, useState } from "react";
import SignInPage from "./SignInPage";
import Sidebar from "./Sidebar";
import {
  Check,
  User2,
  UserCheck,
  UserCheck2,
  UserCog,
  UserCog2,
  UserCogIcon,
  UserIcon,
  UserPlus,
  UserRoundPen,
  Users,
  X,
} from "lucide-react";
import { Link, useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { setUserData } from "../Redux/Slice/userDataSlice.js";
import { setAlertButton } from "../Redux/Slice/alertButtonSlice.js";
import Alert from "./Alert.jsx";
const Connections = () => {
  const userData = useSelector((state) => state.userData.value);
  const alertButton = useSelector((state) => state.alertButton.value);
  const [followersArray, setFollowersArray] = useState([]);
  const [followingArray, setFollowingArray] = useState([]);
  const [pendingConnectionsArray, setPendingConnectionsArray] = useState([]);
  const [connectionsArray, setConnectionsArray] = useState([]);
  const [changer, setChanger] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const arr = [
    followersArray,
    followingArray,
    pendingConnectionsArray,
    connectionsArray,
  ];

  const getData = async (email) => {
    try {
      const response = await fetch(`/api/profile`, {
        method: "POST",
        credentials: "include",
        body: JSON.stringify({ email }),
        headers: {
          "content-type": "application/json",
        },
      });

      if (!response) return;

      const data = await response.json();
      if (data.success) {
        return data.result;
      }
      alert("Error");
      return null;
    } catch (error) {
      alert(error.message);
      return null;
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      if (userData != [] && userData.payload && userData.payload != []) {
        const info = userData.payload.filter(
          (data) => data.email == localStorage.getItem("email"),
        );
        const followersArr = (info[0].followers || []).map((itr) => {
          return getData(itr);
        });
        const arr = await Promise.all(followersArr);
        setFollowersArray(arr);
        const followingArr = (info[0].following || []).map((itr) => {
          return getData(itr);
        });
        const arr2 = await Promise.all(followingArr);
        setFollowingArray(arr2);

        const pendingArr = (info[0].receiveRequest || []).map((itr) => {
          return getData(itr);
        });

        const arr3 = await Promise.all(pendingArr);
        console.log(arr3);
        setPendingConnectionsArray(arr3);

        const connectionsArr = info[0].connections.map((itr) => {
          return getData(itr);
        });

        const arr4 = await Promise.all(connectionsArr);
        setConnectionsArray(arr4);
      } else {
        navigate("/");
      }
    };

    fetchData();
  }, [changer]);

  const acceptedRequestHandler = async (email) => {
    try {
      const connectInfo = {
        sender: email,
        receiver: localStorage.getItem("email"),
      };
      const response = await fetch(`/api/accept-request`, {
        method: "PUT",
        credentials: "include",
        body: JSON.stringify(connectInfo),
        headers: {
          "content-type": "application/json",
        },
      });

      if (!response) return;

      const data = await response.json();
      if (data.success) {
        let updatedPayload = userData.payload.filter(
          (itr) =>
            itr.email != email && itr.email != localStorage.getItem("email"),
        );
        let arr = {
          ...userData.payload.find(
            (itr) => itr.email == localStorage.getItem("email"),
          ),
        };
        let arr2 = { ...userData.payload.find((itr) => itr.email == email) };
        let arr3 = arr.receiveRequest.filter((it) => it != email);
        arr.receiveRequest = arr3;
        arr.connections = [...arr.connections, email];
        let arr4 = arr2.sentRequest.filter(
          (it) => it != localStorage.getItem("email"),
        );
        arr2.sentRequest = arr4;
        arr2.connections = [...arr2.connections, localStorage.getItem("email")];
        updatedPayload = [...updatedPayload, arr, arr2];
        console.log(updatedPayload);
        dispatch(setUserData(updatedPayload));
        setChanger(true);
        return;
      }
      alert("Connection Not Created");
      return;
    } catch (error) {
      console.log(error.message);
      setTimeout(() => {
        dispatch(setAlertButton(""));
      }, 5000);

      dispatch(setAlertButton("Yayy ! You both are Connected Now"));
    }
  };

  const rejectedRequestHandler = async (email) => {
    try {
      const connectInfo = {
        sender: email,
        receiver: localStorage.getItem("email"),
      };
      const response = await fetch(`/api/reject-request`, {
        method: "PUT",
        credentials: "include",
        body: JSON.stringify(connectInfo),
        headers: {
          "content-type": "application/json",
        },
      });

      if (!response) return;

      const data = await response.json();
      if (data.success) {
        let updatedPayload = userData.payload.filter(
          (itr) =>
            itr.email != email && itr.email != localStorage.getItem("email"),
        );
        let arr = {
          ...userData.payload.find(
            (itr) => itr.email == localStorage.getItem("email"),
          ),
        };
        let arr2 = { ...userData.payload.find((itr) => itr.email == email) };
        let arr3 = arr.receiveRequest.filter((it) => it != email);
        arr.receiveRequest = arr3;
        let arr4 = arr2.sentRequest.filter(
          (it) => it != localStorage.getItem("email"),
        );
        arr2.sentRequest = arr4;
        updatedPayload = [...updatedPayload, arr, arr2];
        console.log(updatedPayload);
        dispatch(setUserData(updatedPayload));
        setChanger(true);
        setTimeout(() => {
          dispatch(setAlertButton(""));
        }, 5000);
        dispatch(setAlertButton("Connection Declined Successfully"));
      }
      alert("Connection Not Declined.");
      return;
    } catch (error) {
      console.log(error.message);
      return;
    }
  };

  const [selectedOption, setSelectedOption] = useState(0);
  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-gray-200">
      <Sidebar />
      <div className="min-h-screen lg:ml-64 pt-20 pb-10 px-4 sm:px-6 lg:pt-8 lg:pb-10 lg:px-10 bg-gray-200">
        {alertButton.payload != "" && alertButton.payload && (
          <div className="z-20">
            <Alert />
          </div>
        )}
        <div className="w-full max-w-6xl">
          <div>
            <h1 className="text-black text-2xl sm:text-3xl lg:text-4xl font-bold">
              Connections
            </h1>
            <p className="text-gray-600 font-semibold text-xs sm:text-sm lg:text-base mt-1">
              Manage your network and discover connections
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 my-6 sm:my-8 max-w-3xl">
              {arr.map((data, index) => (
                <div
                  className="py-3 px-4 sm:py-4 sm:px-5 rounded-xl flex justify-center items-center bg-white shadow-xs"
                  key={index}
                >
                  <div className="text-xs sm:text-sm lg:text-base text-center">
                    <h1 className="font-bold text-base sm:text-lg lg:text-xl">
                      {data.length}
                    </h1>
                    {index == 0 && <p className="text-gray-600 font-medium">Followers</p>}
                    {index == 1 && <p className="text-gray-600 font-medium">Following</p>}
                    {index == 2 && <p className="text-gray-600 font-medium">Pending</p>}
                    {index == 3 && <p className="text-gray-600 font-medium">Connections</p>}
                  </div>
                </div>
              ))}
            </div>

            <div className="w-full max-w-2xl p-2 sm:p-2.5 rounded-xl grid grid-cols-2 sm:flex sm:flex-wrap gap-2 sm:gap-3 sm:justify-around bg-white shadow-xs">
              <div
                onClick={() => setSelectedOption(0)}
                className={
                  selectedOption == 0
                    ? "flex items-center justify-center gap-x-2 px-3 py-2 rounded-lg bg-gray-100 cursor-pointer"
                    : "flex items-center justify-center gap-x-2 px-3 py-2 rounded-lg hover:bg-gray-50 cursor-pointer"
                }
              >
                <Users className="w-4 h-4 lg:w-5 lg:h-5 shrink-0" />
                <p
                  className={
                    selectedOption == 0
                      ? "text-xs sm:text-sm lg:text-base font-bold"
                      : "text-xs sm:text-sm lg:text-base"
                  }
                >
                  Followers
                </p>
              </div>

              <div
                onClick={() => setSelectedOption(1)}
                className={
                  selectedOption == 1
                    ? "flex items-center justify-center gap-x-2 px-3 py-2 rounded-lg bg-gray-100 cursor-pointer"
                    : "flex items-center justify-center gap-x-2 px-3 py-2 rounded-lg hover:bg-gray-50 cursor-pointer"
                }
              >
                <UserCheck className="w-4 h-4 lg:w-5 lg:h-5 shrink-0" />
                <p
                  className={
                    selectedOption == 1
                      ? "text-xs sm:text-sm lg:text-base font-bold"
                      : "text-xs sm:text-sm lg:text-base"
                  }
                >
                  Following
                </p>
              </div>

              <div
                onClick={() => setSelectedOption(2)}
                className={
                  selectedOption == 2
                    ? "flex items-center justify-center gap-x-2 px-3 py-2 rounded-lg bg-gray-100 cursor-pointer"
                    : "flex items-center justify-center gap-x-2 px-3 py-2 rounded-lg hover:bg-gray-50 cursor-pointer"
                }
              >
                <UserRoundPen className="w-4 h-4 lg:w-5 lg:h-5 shrink-0" />
                <p
                  className={
                    selectedOption == 2
                      ? "text-xs sm:text-sm lg:text-base font-bold"
                      : "text-xs sm:text-sm lg:text-base"
                  }
                >
                  Pending
                </p>
              </div>

              <div
                onClick={() => setSelectedOption(3)}
                className={
                  selectedOption == 3
                    ? "flex items-center justify-center gap-x-2 px-3 py-2 rounded-lg bg-gray-100 cursor-pointer"
                    : "flex items-center justify-center gap-x-2 px-3 py-2 rounded-lg hover:bg-gray-50 cursor-pointer"
                }
              >
                <UserPlus className="w-4 h-4 lg:w-5 lg:h-5 shrink-0" />
                <p
                  className={
                    selectedOption == 3
                      ? "text-xs sm:text-sm lg:text-base font-bold"
                      : "text-xs sm:text-sm lg:text-base"
                  }
                >
                  Connections
                </p>
              </div>
            </div>

            <div className="w-full grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5 mt-6 sm:mt-8">
              {arr[selectedOption].map((data) => (
                <div
                  className="w-full bg-white rounded-xl p-4 sm:p-5 shadow-xs overflow-hidden"
                  key={data[0]._id}
                >
                  <div className="flex items-start gap-x-3 sm:gap-x-4 min-w-0">
                    {data[0].profile_picture && (
                      <img
                        src={data[0].profile_picture}
                        alt=""
                        className="h-12 w-12 sm:h-14 sm:w-14 lg:h-16 lg:w-16 rounded-full object-cover shrink-0"
                      />
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2 min-w-0">
                        <div className="min-w-0 flex-1">
                          <h1 className="font-bold text-sm sm:text-base truncate">
                            {data[0].full_name}
                          </h1>
                          <p className="text-gray-600 font-semibold text-xs sm:text-sm truncate">
                            @{data[0].username}
                          </p>
                          <p className="text-gray-600 font-semibold truncate text-xs sm:text-sm mt-1">
                            {data[0].bio}
                          </p>
                        </div>
                        {selectedOption == 2 && (
                          <div className="flex flex-col gap-2 shrink-0">
                            <div
                              onClick={() =>
                                acceptedRequestHandler(data[0].email)
                              }
                              className="border-2 border-green-400 hover:bg-green-200 rounded-full h-9 w-9 sm:h-10 sm:w-10 flex justify-center items-center cursor-pointer shrink-0"
                            >
                              <Check color="green" className="w-4 h-4 sm:w-5 sm:h-5" />
                            </div>
                            <div
                              onClick={() =>
                                rejectedRequestHandler(data[0].email)
                              }
                              className="border-2 border-red-400 hover:bg-red-200 rounded-full h-9 w-9 sm:h-10 sm:w-10 flex justify-center items-center cursor-pointer shrink-0"
                            >
                              <X color="red" className="w-4 h-4 sm:w-5 sm:h-5" />
                            </div>
                          </div>
                        )}
                      </div>
                      <Link to={`/profile/${data[0].email}`} className="block w-full mt-4">
                        <button
                          type="button"
                          className="h-10 sm:h-11 w-full px-3 flex justify-center items-center text-xs sm:text-sm font-semibold text-white bg-black hover:bg-neutral-800 rounded-lg cursor-pointer"
                        >
                          View Profile
                        </button>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Connections;