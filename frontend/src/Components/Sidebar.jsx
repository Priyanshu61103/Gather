import React, { useEffect, useRef, useState } from "react";
import { Home, MessageCircle, Search, UserIcon, Users } from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router";
import { setSelectedPage } from "../Redux/Slice/pageSlice.js";
import { setAlertButton } from "../Redux/Slice/alertButtonSlice.js";
import { setProfileData } from "../Redux/Slice/profileDataSlice.js";
const Sidebar = () => {
  const storyButton = useSelector((state) => state.storyButton.value);
  const selectedPage = useSelector((state) => state.selectedPage.value);
  const profileData = useSelector((state) => state.profileData.value);
  const userProfileData = useSelector((state) => state.userProfileData.value);
  const commentSection = useSelector((state) => state.commentSection.value);
  const share = useSelector((state) => state.share.value);
  const email = localStorage.getItem("email");
  const [sidebarVisibility, setSidebarVisibility] = useState(false);
  const sidebarRef = useRef();
  const username = localStorage.getItem("user");
  const dispatch = useDispatch();
  console.log(userProfileData);

  const sidebarHandler = () => {
    setSidebarVisibility(!sidebarVisibility);
  };

  return (
    <div className="z-50">
      <div
        className={
          !storyButton && commentSection == "" && share == ""
            ? "flex lg:hidden h-16 w-full px-3 sm:px-6 border-b-2 bg-white fixed top-0 left-0 right-0 z-30 items-center justify-between overflow-hidden"
            : "flex lg:hidden h-16 w-full px-3 sm:px-6 border-b-2 bg-white fixed top-0 left-0 right-0 z-30 items-center justify-between overflow-hidden opacity-10"
        }
      >
        <div className="flex items-center gap-x-2 min-w-0">
          <img
            src="https://ik.imagekit.io/priyanshu61103/icon.png"
            alt=""
            className="h-11 w-11 sm:h-12 sm:w-12 object-contain shrink-0 cursor-pointer"
            onClick={sidebarHandler}
          />
          <img
            src="https://ik.imagekit.io/priyanshu61103/gather-logo.png"
            alt=""
            className="h-28 w-36 sm:h-32 sm:w-40 object-contain shrink-0"
          />
        </div>
      </div>

      <div
        ref={sidebarRef}
        className={
          !storyButton && commentSection == "" && share == ""
            ? `${sidebarVisibility ? "flex" : "hidden"} lg:flex flex-col justify-between min-h-screen h-full w-72 max-w-[85vw] lg:w-72 border-r-2 bg-white px-5 sm:px-6 py-4 fixed inset-y-0 left-0 z-40 overflow-y-auto`
            : `${sidebarVisibility ? "flex" : "hidden"} lg:flex flex-col justify-between min-h-screen h-full w-72 max-w-[85vw] lg:w-72 border-r-2 bg-white px-5 sm:px-6 py-4 fixed inset-y-0 left-0 z-40 overflow-y-auto opacity-10`
        }
      >
        <div>
          <div className="flex items-center gap-x-2 mb-3">
            <img
              src="../icon.png"
              alt=""
              className="block lg:hidden h-10 w-10 object-contain shrink-0 cursor-pointer"
              onClick={sidebarHandler}
            />
            <img
              src="https://ik.imagekit.io/priyanshu61103/gather-logo.png"
              alt=""
              className="h-24 w-40 lg:h-36 lg:w-56 object-contain"
            />
          </div>

          <div className="w-full flex flex-col gap-y-1">
            <Link to="/" className="w-full">
              <button
                onClick={() => dispatch(setSelectedPage("Feed"))}
                className={
                  selectedPage == "Feed" || selectedPage.payload == "Feed"
                    ? "flex p-2.5 w-full items-center justify-start rounded-lg gap-x-3 bg-gray-200 cursor-pointer"
                    : "flex p-2.5 w-full items-center justify-start rounded-lg gap-x-3 hover:bg-gray-100 cursor-pointer"
                }
              >
                <Home className="shrink-0" />
                <h1 className="text-base lg:text-lg text-gray-600 font-semibold">
                  Feed
                </h1>
              </button>
            </Link>

            <Link to="/messages" className="w-full">
              <button
                onClick={() => dispatch(setSelectedPage("Messages"))}
                className={
                  selectedPage.payload == "Messages"
                    ? "flex w-full items-center justify-start rounded-lg p-2.5 gap-x-3 bg-gray-200 cursor-pointer"
                    : "flex w-full items-center justify-start rounded-lg p-2.5 gap-x-3 hover:bg-gray-100 cursor-pointer"
                }
              >
                <MessageCircle className="shrink-0" />
                <h1 className="text-base lg:text-lg text-gray-600 font-semibold">
                  Messages
                </h1>
              </button>
            </Link>

            <Link to="/connections" className="w-full">
              <button
                onClick={() => dispatch(setSelectedPage("Connections"))}
                className={
                  selectedPage.payload == "Connections"
                    ? "flex w-full items-center justify-start rounded-lg p-2.5 gap-x-3 bg-gray-200 cursor-pointer"
                    : "flex w-full items-center justify-start rounded-lg p-2.5 gap-x-3 hover:bg-gray-100 cursor-pointer"
                }
              >
                <Users className="shrink-0" />
                <h1 className="text-base lg:text-lg text-gray-600 font-semibold">
                  Connections
                </h1>
              </button>
            </Link>

            <Link to="/discover" className="w-full">
              <button
                onClick={() => dispatch(setSelectedPage("Discover"))}
                className={
                  selectedPage.payload == "Discover"
                    ? "flex w-full items-center justify-start rounded-lg p-2.5 gap-x-3 bg-gray-200 cursor-pointer"
                    : "flex w-full items-center justify-start rounded-lg p-2.5 gap-x-3 hover:bg-gray-100 cursor-pointer"
                }
              >
                <Search className="shrink-0" />
                <h1 className="text-base lg:text-lg text-gray-600 font-semibold">
                  Discover
                </h1>
              </button>
            </Link>

            <Link to={`/profile/${email}`} className="w-full">
              <button
                onClick={() => dispatch(setSelectedPage("Profile"))}
                className={
                  selectedPage.payload == "Profile"
                    ? "flex w-full items-center justify-start rounded-lg p-2.5 gap-x-3 bg-gray-200 cursor-pointer"
                    : "flex w-full items-center justify-start rounded-lg p-2.5 gap-x-3 hover:bg-gray-100 cursor-pointer"
                }
              >
                <UserIcon className="shrink-0" />
                <h1 className="text-base lg:text-lg text-gray-600 font-semibold">
                  Profile
                </h1>
              </button>
            </Link>

            <Link to="/create-post" className="w-full mt-2">
              <button className="h-11 lg:h-12 w-full bg-black rounded-lg flex justify-center items-center gap-x-2 cursor-pointer">
                <img
                  src="https://ik.imagekit.io/priyanshu61103/plus-icon.png"
                  alt=""
                  className="h-5 w-5 shrink-0"
                />
                <h1 className="text-base lg:text-lg font-semibold text-white">
                  Create Post
                </h1>
              </button>
            </Link>
          </div>
        </div>

        {userProfileData.payload && userProfileData.payload[0] && (
          <Link to={`/profile/${email}`} className="w-full mt-6">
            <div className="flex items-center gap-x-2.5 hover:bg-gray-200 rounded-xl p-2 min-w-0">
              {profileData.payload[0].profile_picture ? (
                <img
                  src={userProfileData.payload[0].profile_picture}
                  className="h-10 w-10 rounded-full border-2 border-black object-cover shrink-0"
                />
              ) : (
                <img
                  src="https://ik.imagekit.io/priyanshu61103/profile-logo.png"
                  className="h-10 w-10 rounded-full border-2 border-black object-cover shrink-0"
                />
              )}
              <div className="min-w-0 flex-1">
                <h1 className="font-semibold text-sm sm:text-base text-gray-600 truncate">
                  {localStorage.getItem("name")}
                </h1>
                <h2 className="text-xs sm:text-sm text-gray-800 truncate">
                  @{username}
                </h2>
              </div>
            </div>
          </Link>
        )}
      </div>
    </div>
  );
};

export default Sidebar;