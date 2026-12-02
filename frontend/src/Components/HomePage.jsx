import React, { useEffect, useState } from "react";
import "../index.css";
import Sidebar from "./Sidebar";
import SignInPage from "./SignInPage";
import Feed from "./Feed";
import { useSelector } from "react-redux";
import CreateStory from "./CreateStory.jsx";
import ProfilePopUp from "./ProfilePopUp.jsx";
import Loader from "./Loader.jsx";
import { useDispatch } from "react-redux";
import { setProfileData } from "../Redux/Slice/profileDataSlice.js";
import { setUserProfileData } from "../Redux/Slice/userProfileDataSlice.js";
import CommentSection from "./CommentSection.jsx";
import Share from "./Share.jsx";
import { toast } from "react-toastify";

function HomePage() {
  const storyButton = useSelector((state) => state.storyButton.value);
  const editButton = useSelector((state) => state.editButton.value);
  const profileData = useSelector((state) => state.profileData.value);
  const dispatch = useDispatch();
  const username = localStorage.getItem("user");
  const full_name = localStorage.getItem("name");
  const email = localStorage.getItem("email");
  const commentSection = useSelector((state) => state.commentSection.value);
  const share = useSelector((state) => state.share.value);
  const [profile, setProfile] = useState();
  const getProfileData = async () => {
    try {
      const response = await fetch(
        `/api/profile`,
        {
          credentials: "include",
          method: "POST",
          body: JSON.stringify({ email }),
          headers: {
            "content-type": "application/json",
          },
        },
      );
      if (!response.ok) {
        toast.error("Error");
        return;
      }
      const data = await response.json();
      if (data.success) {
        dispatch(setProfileData(data.result));
        setProfile(data.result);
        dispatch(setUserProfileData(data.result));
        return;
      } else {
        toast.error("Error");
        return;
      }
    } catch (error) {
      toast.error(error.message);
      console.log(error.message);
      return;
    }
  };

  useEffect(() => {
    getProfileData();
  }, []);

  return (
    <div className="min-h-screen w-full overflow-x-hidden pb-10 bg-gray-200">
      <div className="w-full">
        {profile && profile[0] && username == full_name && (
          <div className="fixed inset-0 w-full min-h-screen p-4 flex justify-center items-center z-20 overflow-y-auto">
            <div className="w-full max-w-lg flex justify-center">
              <ProfilePopUp />
            </div>
          </div>
        )}
        <div className="relative z-50">
          <Sidebar />
        </div>
        <div
          className={
            profile && username != full_name
              ? "w-full h-auto z-0 lg:z-1"
              : "w-full opacity-10 z-0 lg:z-10"
          }
        >
          <div className="pt-16 lg:pt-0 w-full">
            <Feed />
          </div>
          {storyButton && <CreateStory />}
          {commentSection != "" && <CommentSection />}
          {share != "" && <Share />}
        </div>
      </div>
    </div>
  );
}

export default HomePage;