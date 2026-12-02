import React, { useEffect, useState } from "react";
import SignInPage from "./SignInPage";
import Sidebar from "./Sidebar";
import {
  Link,
  LocationEdit,
  MessageCircle,
  PlusIcon,
  SearchIcon,
  UserPlus,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { setUserData } from "../Redux/Slice/userDataSlice.js";
import { useNavigate } from "react-router";
import { setAlertButton } from "../Redux/Slice/alertButtonSlice.js";
import Alert from "./Alert.jsx";
const Discover = () => {
  const [search, setSearch] = useState("");
  const [completeData, setCompleteData] = useState();
  const [connectionsData, setConnectionsData] = useState();
  const [profile, setProfile] = useState({});
  const dispatch = useDispatch();
  const [arr, setArr] = useState([]);
  const userData = useSelector((state) => state.userData.value);
  const [followingArray, setFollowingArray] = useState([]);
  const [connectingArray, setConnectingArray] = useState([]);
  const [changer, setChanger] = useState(false);
  const alertButton = useSelector((state) => state.alertButton.value);
  const navigate = useNavigate();
  const getDiscoverData = () => {
    if (userData != [] && userData.payload && userData.payload != []) {
      const arr2 = userData.payload.filter(
        (data) => data.username != localStorage.getItem("user"),
      );
      setArr(arr2);
      const profileArr = {
        ...userData.payload.find(
          (data) => data.username == localStorage.getItem("user"),
        ),
      };

      if (profileArr) {
        setProfile(profileArr);
        setFollowingArray(profileArr.following);
      }
      setConnectionsData(arr2);
      setCompleteData(arr2);
    } else {
      navigate("/");
    }
  };

  useEffect(() => {
    getDiscoverData();
  }, [followingArray, changer]);

  const updateFollowing = async (newFollowingArray) => {
    try {
      const info = {
        email: profile.email,
        following: newFollowingArray,
      };
      const response = await fetch(`/api/update-following`, {
        method: "PUT",
        body: JSON.stringify(info),
        headers: {
          "content-type": "application/json",
        },
        credentials: "include",
      });

      if (!response) {
        alert("Error");
        return;
      }

      const data = await response.json();
      console.log(data);
      if (data.success) {
        setChanger(true);
        return;
      } else {
        return;
      }
    } catch (error) {
      console.log(error.message);
      return;
    }
  };

  const updateFollower = async (email) => {
    try {
      const info = {
        email: email,
        followerEmail: profile.email,
      };
      const response = await fetch(`/api/update-follower`, {
        method: "PUT",
        body: JSON.stringify(info),
        headers: {
          "content-type": "application/json",
        },
        credentials: "include",
      });

      if (!response) {
        alert("Error");
        return;
      }

      const data = await response.json();
      console.log(data);
      if (data.success) {
        setChanger(true);
        return;
      } else {
        alert("Error");
        return;
      }
    } catch (error) {
      alert(error.message);
      return;
    }
  };

  const followHandler = (email) => {
    let newFollowingArray = [];
    if (!followingArray.includes(email)) {
      newFollowingArray = [...followingArray, email];
    } else {
      newFollowingArray = followingArray.filter((itr) => itr != email);
    }

    setFollowingArray(newFollowingArray);
    setProfile({ ...profile, following: newFollowingArray });

    const updatedPayload = userData.payload.map((info) => {
      if (info.username == localStorage.getItem("user")) {
        return { ...info, following: newFollowingArray };
      } else {
        if (info.email == email) {
          if (!(info.followers || []).includes(profile.email))
            return { ...info, followers: [...info.followers, profile.email] };
          else {
            const newFollowersArr = (info.followers || []).filter(
              (data) => data != profile.email,
            );
            return { ...info, followers: newFollowersArr };
          }
        } else {
          return info;
        }
      }
    });

    dispatch(setUserData(updatedPayload));
    updateFollowing(newFollowingArray);
    updateFollower(email);
  };

  const connectHandler = async (email) => {
    try {
      const info = {
        senderEmail: profile.email,
        receiverEmail: email,
      };

      const response = await fetch(`/api/save-connect-request`, {
        method: "PUT",
        credentials: "include",
        body: JSON.stringify(info),
        headers: {
          "content-type": "application/json",
        },
      });

      if (!response) {
        alert("Error");
        return;
      }

      const data = await response.json();
      if (data.success) {
        // alert("Connection Request Sent.");
        setTimeout(() => {
          dispatch(setAlertButton(""));
        }, 5000);
        dispatch(setAlertButton("Connection Request Sent."));
        let updatedPayload = userData.payload.map((info) => {
          console.log(info);
          if (info.email == profile.email) {
            return { ...info, sentRequest: [...info.sentRequest, email] };
          }
          if (info.email == email) {
            return {
              ...info,
              receiveRequest: [...info.receiveRequest, profile.email],
            };
          }
          return info;
        });
        dispatch(setUserData(updatedPayload));
        setChanger(true);
        return;
      }
      alert("No Connection Request Sent");
      return;
    } catch (error) {
      alert(error.message);
      return;
    }
  };

  const searchHandler = (e) => {
    const arr = completeData.filter(
      (data) =>
        data._id.toLowerCase().includes(search.toLowerCase()) ||
        data.full_name.toLowerCase().includes(search.toLowerCase()) ||
        `@${data.username.toLowerCase()}`.includes(search.toLowerCase()) ||
        data.bio.toLowerCase().includes(search.toLowerCase()) ||
        data.location.toLowerCase().includes(search.toLowerCase()),
    );
    setConnectionsData(arr);
  };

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
            <h1 className="text-black text-2xl sm:text-3xl lg:text-4xl font-bold z-0">
              Discover
            </h1>
            <p className="text-gray-600 font-semibold text-xs sm:text-sm lg:text-base mt-1">
              Connect with amazing people and grow your network
            </p>
          </div>

          <div className="w-full max-w-4xl p-2.5 sm:p-4 lg:p-5 rounded-xl flex items-center bg-white my-5 sm:my-7 shadow-xs">
            <div className="h-9 w-9 sm:h-10 sm:w-10 border-2 border-r-0 border-gray-300 flex justify-center items-center rounded-l-lg shrink-0">
              <SearchIcon color="gray" className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <input
              type="text"
              name="discover-search"
              id="discover-search"
              onChange={(e) => {
                setSearch(e.target.value);
                if (e.target.value.trim() == "") {
                  setConnectionsData(connectionsCompleteData);
                }
                searchHandler();
              }}
              placeholder="Search people by name,username,bio,or location..."
              className="h-9 sm:h-10 flex-1 min-w-0 pr-3 border-2 border-l-0 border-gray-300 rounded-r-lg text-xs sm:text-sm lg:text-base outline-none placeholder:font-light placeholder:text-gray-800"
            />
          </div>

          <div className="w-full grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5 mt-5">
            {connectionsData &&
              connectionsData.map((data) => (
                <div
                  className="w-full border-2 border-gray-300 rounded-xl bg-white flex flex-col justify-between p-4 sm:p-5 overflow-hidden"
                  key={data._id}
                >
                  <div className="w-full">
                    <div className="w-full flex flex-col items-center text-center gap-2">
                      <img
                        src={data.profile_picture}
                        alt=""
                        className="h-14 w-14 sm:h-16 sm:w-16 rounded-full object-cover shrink-0"
                      />
                      <div className="w-full min-w-0">
                        <h1 className="font-bold text-sm sm:text-base truncate">
                          {data.full_name}
                        </h1>
                        <p className="text-gray-600 text-xs sm:text-sm truncate">
                          @{data.username}
                        </p>
                      </div>
                    </div>

                    <div className="min-h-14 w-full mt-3 mb-4 text-xs sm:text-sm flex justify-center items-center text-center text-gray-900">
                      <p className="w-full line-clamp-3 break-words">
                        {data.bio}
                      </p>
                    </div>
                  </div>

                  <div className="w-full">
                    <div className="w-full flex flex-wrap justify-center items-center gap-2 my-3">
                      <button
                        type="button"
                        className="border-2 border-gray-300 rounded-full flex items-center text-xs gap-x-1.5 px-2.5 py-1 max-w-full"
                      >
                        <LocationEdit className="w-3.5 h-3.5 shrink-0" />
                        <p className="truncate">{data.location}</p>
                      </button>

                      <button
                        type="button"
                        className="border-2 border-gray-300 rounded-full text-xs px-2.5 py-1 shrink-0"
                      >
                        <p>{data.followers.length} Followers</p>
                      </button>
                    </div>

                    <div className="w-full flex items-center gap-2 mt-3">
                      <button
                        type="button"
                        className="flex-1 min-w-0 text-xs sm:text-sm flex justify-center items-center bg-black hover:bg-neutral-800 text-white rounded-lg gap-x-1.5 py-2 px-2.5 cursor-pointer"
                        onClick={() => followHandler(data.email)}
                      >
                        <UserPlus color="white" className="w-4 h-4 shrink-0" />
                        {followingArray.includes(data.email) ? (
                          <p className="truncate">Following</p>
                        ) : (
                          <p className="truncate">Follow</p>
                        )}
                      </button>

                      <button
                        type="button"
                        className="flex-1 min-w-0 text-xs sm:text-sm flex justify-center items-center bg-black hover:bg-neutral-800 text-white rounded-lg gap-x-1.5 py-2 px-2.5 cursor-pointer"
                        onClick={() => connectHandler(data.email)}
                      >
                        <div className="flex items-center gap-x-1.5 min-w-0">
                          <Link color="white" className="w-4 h-4 shrink-0" />
                          {data.receiveRequest.includes(profile.email) ||
                          data.sentRequest.includes(profile.email) ? (
                            <p className="truncate">Pending</p>
                          ) : data.connections.includes(profile.email) ? (
                            <p className="truncate">Connected</p>
                          ) : (
                            <p className="truncate">Connect</p>
                          )}
                        </div>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Discover;