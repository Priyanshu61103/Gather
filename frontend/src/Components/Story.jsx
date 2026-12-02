import React, { useEffect, useState } from "react";
import moment from "moment";
import { useDispatch, useSelector } from "react-redux";
import { switchOff, switchOn } from "../Redux/Slice/storySlice";
import CreateStory from "./CreateStory";
import { useNavigate } from "react-router";
import StoryPage from "./StoryPage";
import { PlusCircle, PlusCircleIcon } from "lucide-react";
import { toast } from "react-toastify";

const Story = () => {
  const storyButton = useSelector((state) => state.storyButton.value);
  const profileData = useSelector((state) => state.profileData.value);
  const [storyData, setStoryData] = useState([]);
  const [usersProfile, setUsersProfile] = useState([]);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const newStoryCreator = () => {
    if (storyButton) dispatch(switchOff());
    else dispatch(switchOn());
  };

  const storyHandler = (id, index) => {
    navigate(`/story-page/${id}`, { state: { profile: usersProfile[index] } });
  };

  const getUsersData = async (arr) => {
    const profileArr = arr.map(async (info) => {
      try {
        const response = await fetch(
          `/api/profile`,
          {
            credentials: "include",
            method: "POST",
            body: JSON.stringify({ email: info.user }),
            headers: {
              "content-type": "application/json",
            },
          },
        );

        if (!response.ok) return null;

        const data = await response.json();
        if (data.success) {
          return data.result[0];
        }
      } catch (error) {
        toast.error("Error while Fetching Profile at StoryPage.jsx");
        console.log(error.message);
        return null;
      }
    });
    // Promise.all will maintain order of all asynchronous statements
    const profileArr2 = await Promise.all(profileArr);
    setUsersProfile(profileArr2);
  };

  const getStoriesData = async () => {
    try {
      const response = await fetch(
        `/api/get-story-data`,
        {
          credentials: "include",
        },
      );

      if (!response.ok) return;

      const data = await response.json();
      if (data.success) {
        let arr = data.result;
        arr.reverse();
        setStoryData(arr);
        getUsersData(arr);
      }
    } catch (error) {
      toast.error("Error");
      console.log(error.message);
    }
  };
  useEffect(() => {
    getStoriesData();
  }, []);

  return (
    <div className="w-full min-w-0 z-0">
      <div className="w-full flex items-stretch gap-3 sm:gap-4 overflow-x-auto pb-1 z-0">
        <div className="shrink-0 flex items-stretch">
          <div
            onClick={newStoryCreator}
            className="h-44 w-28 sm:h-52 sm:w-36 lg:h-56 lg:w-[188px] rounded-2xl flex flex-col justify-center items-center border-2 sm:border-4 border-dashed border-black px-2 text-center cursor-pointer"
          >
            <img
              src="https://ik.imagekit.io/priyanshu61103/plus-icon-2.png"
              alt=""
              className="h-10 w-10 sm:h-12 sm:w-12 lg:h-14 lg:w-14 object-contain mb-1.5"
            />
            <h1 className="font-bold font-sans text-xs sm:text-sm lg:text-base">
              Create Story
            </h1>
          </div>
        </div>

        <div className="flex items-stretch gap-3 sm:gap-4 shrink-0">
          {storyData.map((data, index) => (
            <div
              onClick={() => storyHandler(data._id, index)}
              key={data._id}
              className="relative h-44 w-28 sm:h-52 sm:w-36 lg:h-56 lg:w-[188px] rounded-2xl border-2 sm:border-4 border-black overflow-hidden shrink-0 cursor-pointer"
              style={
                data.media_type == "text"
                  ? { backgroundColor: `${data.background_color}` }
                  : { backgroundColor: "black" }
              }
            >
              {data.media_type == "image" && (
                <img
                  src={data.media_url}
                  className="w-full h-full object-cover opacity-40"
                />
              )}
              {data.media_type == "video" && (
                <video
                  src={data.media_url}
                  className="w-full h-full object-cover opacity-40"
                ></video>
              )}

              <div className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 z-20">
                {usersProfile != [] && usersProfile[index] ? (
                  <img
                    src={usersProfile[index].profile_picture}
                    alt="#"
                    className="h-9 w-9 sm:h-11 sm:w-11 lg:h-14 lg:w-14 rounded-full border-2 lg:border-4 border-white object-cover"
                  />
                ) : (
                  <img
                    src="../profile-logo-2.png"
                    alt="#"
                    className="h-9 w-9 sm:h-11 sm:w-11 lg:h-14 lg:w-14 rounded-full border-2 lg:border-4 border-white object-cover bg-white"
                  />
                )}
              </div>

              {data.media_type == "text" && (
                <div className="absolute inset-x-2.5 top-1/2 -translate-y-1/2 z-10">
                  <p className="text-white text-sm sm:text-base lg:text-xl text-center truncate">
                    {data.content}
                  </p>
                </div>
              )}

              <div className="absolute bottom-2.5 right-2.5 sm:bottom-3 sm:right-3 z-20 text-white text-[10px] sm:text-xs text-right max-w-[90%] truncate">
                <p>{moment(data.createdAt).fromNow()}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Story;