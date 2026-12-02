import React, { useEffect, useState } from "react";
import { Navigate, useLocation, useParams } from "react-router";
import { X } from "lucide-react";
import { Link } from "react-router";
import { useRef } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
const StoryPage = () => {
  const { id } = useParams();
  const [mediaData, setMediaData] = useState();
  const location = useLocation();
  const profileData = location.state.profile;
  const [progress, setProgress] = useState(0);
  const [viewStory, setViewStory] = useState(true);
  const videoRef = useRef(null);
  const getStory = async () => {
    try {
      const info = { _id: id };
      console.log(info);
      const response = await fetch(`/api/get-story`, {
        credentials: "include",
        method: "POST",
        body: JSON.stringify(info),
        headers: {
          "content-type": "application/json",
        },
      });

      if (!response.ok) return;

      const data = await response.json();
      if (data.success) {
        console.log(data.result);
        setMediaData(data.result);
        if ((data.result).media_type != "video") progressBarHandler();
        return;
      }
    } catch (error) {
      toast.error("Error at StoryPage.jsx");
      console.log(error.message);
      return;
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      await getStory();
    };

    fetchData();
  }, []);

  const progressBarHandler = () => {
    let duration = 10000;
    let stepTime = 100;
    let elapsed = 0;

    const interval = setInterval(() => {
      elapsed += stepTime;
      setProgress((elapsed / duration) * 100);
    }, stepTime);

    const timer = setTimeout(() => {
      setViewStory(false);
      clearInterval(interval);
    }, duration);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  };

  const videoHandler = () => {
    let duration = videoRef.current.duration * 1000;
    let stepTime = 100;
    let elapsed = 0;

    const timer = setTimeout(() => {
      setViewStory(false);
    }, duration);

    return () => {
      clearTimeout(timer);
    };
  };

  let viewStoryData;
  if (mediaData) {
    switch (mediaData.media_type) {
      case "text":
        viewStoryData = (
          <div className="flex-1 w-full px-5 sm:px-10 md:px-16 py-6 flex justify-center items-center text-center min-h-0">
            <h1 className="text-white text-xl sm:text-2xl lg:text-4xl font-semibold max-w-2xl break-words">
              {mediaData.content}
            </h1>
          </div>
        );
        break;
      case "image":
        viewStoryData = (
          <div className="flex-1 w-full px-3 sm:px-8 pb-6 flex justify-center items-center min-h-0 overflow-hidden">
            <img
              src={mediaData.media_url}
              alt="#"
              className="max-w-full max-h-full w-auto h-auto object-contain rounded-lg"
            />
          </div>
        );
        break;
      case "video":
        viewStoryData = (
          <div className="flex-1 w-full px-3 sm:px-8 pb-6 flex justify-center items-center min-h-0 overflow-hidden">
            <video
              ref={videoRef}
              src={mediaData.media_url}
              onLoadedMetadata={videoHandler}
              alt="#"
              autoPlay
              className="max-w-full max-h-full w-auto h-auto object-contain rounded-lg"
            />
          </div>
        );
        break;
      default:
        break;
    }
  }

  return (
    <div className="h-screen w-screen overflow-hidden">
      {viewStory && (
        <div
          className="h-full w-full font-semibold flex flex-col overflow-hidden"
          style={
            mediaData && mediaData.media_type == "text"
              ? { backgroundColor: mediaData.background_color }
              : { backgroundColor: "black" }
          }
        >
          <div className="w-full h-1 bg-gray-300 shrink-0">
            {mediaData && mediaData.media_type != "video" && (
              <div
                className="bg-white h-full transition-all duration-100 ease-linear"
                style={{ width: `${progress}%` }}
              ></div>
            )}
          </div>

          <div className="w-full px-3 sm:px-6 lg:px-10 py-3 sm:py-4 flex justify-between items-center gap-3 shrink-0">
            <div
              className="h-11 sm:h-14 lg:h-16 min-w-0 max-w-[75%] sm:max-w-xs px-3 sm:px-4 text-white border-2 border-white rounded-xl flex items-center gap-x-2.5 sm:gap-x-3 z-20"
              style={{ backgroundColor: "rgb(39, 39, 39)" }}
            >
              {profileData && (
                <img
                  src={profileData.profile_picture}
                  alt=""
                  className="h-7 w-7 sm:h-9 sm:w-9 lg:h-10 lg:w-10 rounded-full object-cover shrink-0"
                />
              )}
              {profileData && (
                <h1 className="text-xs sm:text-sm lg:text-base truncate">
                  {profileData.full_name}
                </h1>
              )}
            </div>

            <div className="z-20 shrink-0">
              <Link to="/" className="flex items-center justify-center p-1">
                <X color="white" className="w-6 h-6 sm:w-7 sm:h-7" />
              </Link>
            </div>
          </div>

          {viewStoryData}
        </div>
      )}
      {!viewStory && <Navigate to="/" />}
    </div>
  );
};

export default StoryPage;