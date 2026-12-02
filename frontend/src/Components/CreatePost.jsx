import React, { useState } from "react";
import SignInPage from "./SignInPage";
import Sidebar from "./Sidebar";
import { Image, X } from "lucide-react";
import { setAlertButton } from "../Redux/Slice/alertButtonSlice.js";
import { useDispatch, useSelector } from "react-redux";
import Alert from "./Alert";
const CreatePost = () => {
  const [postData, setPostData] = useState({
    content: "",
    image_urls: [],
  });
  const alertButton = useSelector((state) => state.alertButton.value);
  const profileData = useSelector((state) => state.profileData.value);
  const dispatch = useDispatch();
  const submitHandler = async () => {
    try {
      console.log(postData);
      if (postData.content == "" && postData.image_urls == []) {
        alert("Write Something to Post");
        return;
      }
      const formData = new FormData();
      formData.append("user", profileData.payload[0].email);
      formData.append("content", postData.content);
      if (postData.image_urls != [])
        formData.append("image_urls", postData.image_urls[0]);
      else formData.append("image_urls", postData.image_urls);
      if (postData.content != "" && formData.get("image_urls") != "undefined")
        formData.append("post_type", "text with image");
      else if (formData.get("image_urls") != "undefined")
        formData.append("post_type", "image");
      else formData.append("post_type", "text");
      formData.append("likes_count", []);
      formData.append("createdAt", new Date());
      formData.append("updatedAt", new Date());
      console.log(Object.fromEntries(formData));

      const response = await fetch(`/api/create-post`, {
        method: "POST",
        body: formData,
        credentials:"include"
      });

      if (!response) {
        alert("Error");
        return;
      }

      const data = await response.json();
      if (data.success) {
        setTimeout(() => {
          dispatch(setAlertButton(""));
        }, 5000);
        dispatch(setAlertButton("Posted Successfully"));
        return;
      } else {
        setTimeout(() => {
          dispatch(setAlertButton(""));
        }, 5000);
        dispatch(setAlertButton("Not Posted"));
        return;
      }
    } catch (error) {
      setTimeout(() => {
        dispatch(setAlertButton(""));
      }, 5000);
      dispatch(setAlertButton(error.message));
      return;
    }
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-gray-200">
      <Sidebar />
      <div className="min-h-screen lg:ml-64 pt-20 pb-10 px-4 sm:px-6 lg:pt-8 lg:pb-12 lg:px-10 bg-gray-200">
        {alertButton.payload != "" && alertButton.payload && (
          <div className="z-20">
            <Alert />
          </div>
        )}
        <div className="w-full max-w-2xl">
          <div className="w-full">
            <h1 className="text-black text-2xl sm:text-3xl lg:text-4xl font-bold">
              Create Post
            </h1>
            <p className="text-gray-600 font-semibold text-xs sm:text-sm lg:text-base mt-1">
              Share your thoughts with the world
            </p>
          </div>

          <div className="w-full bg-white rounded-xl p-4 sm:p-5 lg:p-6 mt-5 sm:mt-7 shadow-xs">
            {(profileData && profileData.payload) && (
              <div className="flex items-center gap-x-3 min-w-0">
                {profileData.payload[0].profile_picture != "" ? (
                  <img
                    src={profileData.payload[0].profile_picture}
                    alt=""
                    className="h-11 w-11 sm:h-12 sm:w-12 lg:h-14 lg:w-14 rounded-full object-cover shrink-0"
                  />
                ) : (
                  <img
                    src="../profile-logo-2.png"
                    alt=""
                    className="h-11 w-11 sm:h-12 sm:w-12 lg:h-14 lg:w-14 rounded-full object-cover shrink-0"
                  />
                )}
                <div className="min-w-0 flex-1">
                  <h1 className="font-bold text-sm sm:text-base lg:text-lg truncate">
                    {profileData.payload[0].full_name}
                  </h1>
                  <div className="flex items-center gap-x-2 text-gray-600 text-xs sm:text-sm">
                    <p className="truncate">@{profileData.payload[0].username}</p>
                  </div>
                </div>
              </div>
            )}

            <div className="mt-4 sm:mt-5 w-full">
              <textarea
                name="new-post"
                id="new-post"
                rows="4"
                placeholder="What's happening ?"
                onChange={(event) =>
                  setPostData({ ...postData, content: event.target.value })
                }
                className="w-full p-2.5 sm:p-3 text-sm sm:text-base outline-none border-b-2 sm:border-b-4 border-gray-300 focus:border-black placeholder:text-gray-400 resize-none"
              ></textarea>
            </div>

            {postData.image_urls && postData.image_urls[0] && (
              <div className="relative w-full max-w-sm mt-4 rounded-xl overflow-hidden border border-gray-200">
                <img
                  src={URL.createObjectURL(postData.image_urls[0])}
                  alt="Selected preview"
                  className="w-full max-h-60 h-auto object-cover"
                />
                <button
                  type="button"
                  onClick={() => setPostData({ ...postData, image_urls: [] })}
                  className="absolute top-2 right-2 h-7 w-7 rounded-full bg-black/70 hover:bg-black text-white flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            <div className="w-full flex justify-between items-center gap-3 pt-4 sm:pt-5">
              <div>
                <label
                  htmlFor="post-image"
                  className="inline-flex items-center justify-center p-2 rounded-lg hover:bg-gray-100 cursor-pointer shrink-0"
                >
                  <Image className="w-5 h-5 sm:w-6 sm:h-6 text-gray-700" />
                </label>
                <input
                  onChange={(event) => {
                    setPostData({
                      ...postData,
                      image_urls: Array.from(event.target.files),
                    });
                  }}
                  type="file"
                  id="post-image"
                  className="hidden"
                />
              </div>

              <button
                type="button"
                onClick={submitHandler}
                className="h-10 sm:h-11 px-4 sm:px-6 bg-black hover:bg-neutral-800 text-white text-xs sm:text-sm lg:text-base font-medium rounded-xl flex justify-center items-center cursor-pointer shrink-0"
              >
                Publish Post
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreatePost;