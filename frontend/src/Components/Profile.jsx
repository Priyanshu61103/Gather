import React, { useEffect, useState } from "react";
import SignInPage from "./SignInPage";
import Sidebar from "./Sidebar";
import { useParams } from "react-router";
import moment from "moment";
import { Calendar, Edit, LocationEdit, LogOut } from "lucide-react";
import { Heart, MessageCircle, Share2 } from "lucide-react";
import EditProfile from "./EditProfile";
import { useDispatch, useSelector } from "react-redux";
import { setEditButton } from "../Redux/Slice/editSlice";
import Loader from "./Loader";
import Alert from "./Alert";
import { setAlertButton } from "../Redux/Slice/alertButtonSlice";
import LogOutPage from "./LogOutPage";
import { setProfileData } from "../Redux/Slice/profileDataSlice";
const Profile = () => {
  const { email } = useParams();
  const [profile, setProfile] = useState();
  const [selectedDiv, setSelectedDiv] = useState("Posts");
  let postArray = [];
  const [postsData, setPostsData] = useState();
  const alertButton = useSelector((state) => state.alertButton.value);
  const profileData = useSelector((state) => state.profileData.value);
  const editButton = useSelector((state) => state.editButton.value);
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [alertBtn, setAlertBtn] = useState(false);
  let contentArray = [];

  const getPostsData = async () => {
    try {
      const response = await fetch(`/api/get-posts-data`, {
        credentials: "include",
      });
      if (!response) {
        alert("Error");
        return;
      }
      const data = await response.json();
      if (data.success) {
        const arr = data.result;
        const userPostData = arr.filter((info) => postArray.includes(info._id));
        userPostData.reverse();
        setPostsData(userPostData);
        return;
      } else {
        return;
      }
    } catch (error) {
      alert(error.message);
      return;
    }
  };

  const getProfileData = async () => {
    try {
      const response = await fetch(`/api/profile`, {
        credentials: "include",
        method: "POST",
        body: JSON.stringify({ email }),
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
        if (
          alertButton.payload != "Profile Updated" &&
          alertButton.payload != "Profile Not Updated"
        ) {
          setTimeout(() => {
            setLoading(false);
          }, 3000);
          setLoading(true);
        }
        dispatch(setProfileData(data.result));
        setProfile(data.result);
        postArray = data.result[0].posts;
        getPostsData();
        return;
      } else {
        if (
          alertButton.payload != "Profile Updated" &&
          alertButton.payload != "Profile Not Updated"
        ) {
          setTimeout(() => {
            setLoading(false);
          }, 3000);
          setLoading(true);
        }
        // return;
      }
    } catch (error) {
      if (
        alertButton.payload != "Profile Updated" &&
        alertButton.payload != "Profile Not Updated"
      ) {
        setTimeout(() => {
          setLoading(false);
        }, 3000);
        setLoading(true);
      }
      console.log(error.message);
      return;
    }
  };

  useEffect(() => {
    getProfileData();
    if (
      alertButton.payload == "Profile Updated" ||
      alertButton.payload == "Profile Not Updated"
    ) {
      setTimeout(() => {
        setAlertBtn(false);
        dispatch(setAlertButton(""));
      }, 5000);
      setAlertBtn(true);
    }
  }, [
    alertButton.payload == "Profile Updated",
    alertButton.payload == "Profile Not Updated",
    email,
  ]);

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-gray-200">
      {!loading && (
        <div className="min-h-screen w-full bg-gray-200">
          {alertBtn && (
            <div className="z-20">
              <Alert />
            </div>
          )}

          <div
            className={!editButton ? "opacity-100 z-20" : "opacity-50 z-20"}
          >
            <Sidebar />
          </div>

          <div className="min-h-screen lg:ml-64 pt-20 pb-10 px-4 sm:px-6 lg:pt-8 lg:pb-12 lg:px-10 z-0">
            <div className="w-full max-w-4xl mx-auto">
              <div
                className={
                  !editButton
                    ? "w-full bg-white rounded-2xl overflow-hidden shadow-xs opacity-100"
                    : "w-full bg-white rounded-2xl overflow-hidden shadow-xs opacity-50"
                }
              >
                {profile && (
                  <div className="w-full">
                    <div
                      className="h-36 sm:h-48 lg:h-64 w-full bg-cover bg-center"
                      style={
                        profile[0].cover_photo != undefined
                          ? {
                              backgroundImage: `url(${profile[0].cover_photo})`,
                            }
                          : {
                              backgroundImage: `url(https://ik.imagekit.io/priyanshu61103/sample_cover.jpg)`,
                            }
                      }
                    ></div>

                    <div className="px-4 sm:px-6 lg:px-8 pb-4 sm:pb-6">
                      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 -mt-10 sm:-mt-14 lg:-mt-16 mb-4">
                        {profile[0].profile_picture ? (
                          <div className="h-20 w-20 sm:h-28 sm:w-28 lg:h-36 lg:w-36 rounded-full bg-white flex justify-center items-center border-2 border-gray-200 shrink-0 shadow-sm">
                            <img
                              src={profile[0].profile_picture}
                              alt=""
                              className="h-16 w-16 sm:h-24 sm:w-24 lg:h-32 lg:w-32 rounded-full object-cover"
                            />
                          </div>
                        ) : (
                          <div className="h-20 w-20 sm:h-28 sm:w-28 lg:h-36 lg:w-36 rounded-full bg-white flex justify-center items-center border-2 border-gray-200 shrink-0 shadow-sm">
                            <img
                              src="https://ik.imagekit.io/priyanshu61103/profile-logo.png"
                              alt=""
                              className="h-16 w-16 sm:h-24 sm:w-24 lg:h-32 lg:w-32 rounded-full object-cover"
                            />
                          </div>
                        )}

                        {email === localStorage.getItem("email") && (
                          <div className="flex flex-wrap items-center gap-2 sm:gap-3 shrink-0">
                            <LogOutPage />
                            <button
                              type="button"
                              onClick={() => dispatch(setEditButton())}
                              className="h-fit w-fit border-2 border-gray-400 hover:bg-gray-100 px-2.5 py-1.5 lg:px-3.5 lg:py-2 rounded-lg flex items-center gap-x-2 cursor-pointer shrink-0"
                            >
                              <Edit className="w-4 h-4 lg:w-5 lg:h-5 shrink-0" />
                              <p className="font-semibold text-black text-xs sm:text-sm lg:text-base">
                                Edit
                              </p>
                            </button>
                          </div>
                        )}
                      </div>

                      <div className="w-full min-w-0">
                        <h1 className="font-bold text-xl sm:text-2xl lg:text-4xl break-words">
                          {profile[0].full_name}
                        </h1>
                        <p className="text-gray-600 text-xs sm:text-sm lg:text-base font-semibold mt-1 truncate">
                          @{profile[0].username}
                        </p>

                        <p className="w-full max-w-2xl text-xs sm:text-sm lg:text-base text-gray-600 font-semibold mt-3 break-words">
                          {profile[0].bio}
                        </p>

                        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-gray-800 mt-3 sm:mt-4">
                          <div className="flex items-center gap-x-1.5 text-xs sm:text-sm lg:text-base">
                            <LocationEdit className="w-4 h-4 lg:w-5 lg:h-5 shrink-0" />
                            <p className="break-words">{profile[0].location}</p>
                          </div>

                          <div className="flex items-center gap-x-1.5 text-xs sm:text-sm lg:text-base">
                            <Calendar className="w-4 h-4 lg:w-5 lg:h-5 shrink-0" />
                            <p>
                              Joined {moment(profile[0].createdAt).fromNow()}
                            </p>
                          </div>
                        </div>

                        <div className="h-0.5 w-full bg-gray-300 my-4 sm:my-6"></div>

                        <div className="flex flex-wrap items-center gap-x-6 sm:gap-x-10 gap-y-2">
                          <div className="flex gap-x-1.5 items-baseline">
                            <h1 className="text-lg sm:text-2xl lg:text-3xl font-bold">
                              {profile[0].posts.length}
                            </h1>
                            <p className="text-gray-600 text-xs sm:text-sm lg:text-base">
                              Posts
                            </p>
                          </div>

                          <div className="flex gap-x-1.5 items-baseline">
                            <h1 className="text-lg sm:text-2xl lg:text-3xl font-bold">
                              {profile[0].followers.length}
                            </h1>
                            <p className="text-gray-600 text-xs sm:text-sm lg:text-base">
                              Followers
                            </p>
                          </div>

                          <div className="flex gap-x-1.5 items-baseline">
                            <h1 className="text-lg sm:text-2xl lg:text-3xl font-bold">
                              {profile[0].following.length}
                            </h1>
                            <p className="text-gray-600 text-xs sm:text-sm lg:text-base">
                              Following
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <div className="w-full border-t border-gray-200 px-4 py-3 flex justify-center">
                  <div className="w-full max-w-md flex items-center justify-center bg-gray-100 p-1 gap-x-1.5 rounded-xl">
                    {["Posts", "Media", "Likes"].map((data, index) => (
                      <button
                        type="button"
                        key={index}
                        onClick={() => setSelectedDiv(data)}
                        className={
                          selectedDiv == data
                            ? "flex-1 py-1.5 px-3 lg:py-2 bg-black text-white text-xs sm:text-sm lg:text-base font-medium rounded-lg cursor-pointer"
                            : "flex-1 py-1.5 px-3 lg:py-2 bg-transparent text-black hover:bg-gray-200 text-xs sm:text-sm lg:text-base font-medium rounded-lg cursor-pointer"
                        }
                      >
                        {data}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {selectedDiv == "Posts" && (
                <div
                  className={
                    !editButton
                      ? "w-full flex flex-col items-center gap-5 sm:gap-6 mt-6 sm:mt-8 opacity-100 z-10"
                      : "w-full flex flex-col items-center gap-5 sm:gap-6 mt-6 sm:mt-8 opacity-50 z-10"
                  }
                >
                  {postsData && postsData.length > 0 ? (
                    postsData.map((data) => (
                      <div
                        key={data._id}
                        className="w-full max-w-[740px] bg-white rounded-xl text-black p-4 sm:p-5 shadow-xs overflow-hidden z-30"
                      >
                        <div className="flex items-center gap-x-3 min-w-0">
                          <img
                            src={
                              profile[0].profile_picture
                                ? profile[0].profile_picture
                                : "../../assets/sample_profile.jpg"
                            }
                            alt=""
                            className="h-11 w-11 sm:h-12 sm:w-12 lg:h-14 lg:w-14 rounded-full object-cover shrink-0"
                          />
                          <div className="min-w-0 flex-1">
                            <h1 className="font-bold text-sm sm:text-base lg:text-lg truncate">
                              {profile[0].full_name}
                            </h1>
                            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-gray-600 text-xs lg:text-sm font-semibold">
                              <p className="truncate">@{profile[0].username}</p>
                              <div className="h-1 w-1 rounded-full bg-gray-600 shrink-0"></div>
                              <p className="shrink-0">
                                {moment(data.createdAt).fromNow()}
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="hidden">
                          {(contentArray = data.content.split(" "))}
                        </div>
                        <div className="w-full">
                          <div className="w-full my-3 sm:my-4 flex flex-wrap text-black gap-x-1 gap-y-0.5 break-words">
                            {contentArray.map((info, index) => (
                              <div key={index} className="max-w-full">
                                <h1
                                  className="font-semibold text-sm lg:text-base break-words"
                                  style={
                                    info.includes("#")
                                      ? { color: "blue" }
                                      : { color: "black" }
                                  }
                                >
                                  {info}
                                </h1>
                              </div>
                            ))}
                          </div>
                        </div>
                        {data.post_type != "text" && (
                          <div className="w-full overflow-hidden rounded-lg">
                            <img
                              src={data.image_urls[0]}
                              alt=""
                              className="w-full max-h-[500px] h-auto object-cover rounded-lg"
                            />
                          </div>
                        )}
                        <div className="h-0.5 w-full bg-gray-300 rounded-full my-4"></div>
                        <div className="flex items-center gap-x-5 sm:gap-x-6">
                          <div className="flex items-center gap-x-1.5">
                            <Heart color="gray" className="w-5 h-5" />
                            <p className="text-gray-600 text-xs sm:text-sm">
                              {data.likes_count.length}
                            </p>
                          </div>
                          <div className="flex items-center gap-x-1.5">
                            <MessageCircle color="gray" className="w-5 h-5" />
                            <p className="text-gray-600 text-xs sm:text-sm">12</p>
                          </div>
                          <div className="flex items-center gap-x-1.5">
                            <Share2 color="gray" className="w-5 h-5" />
                            <p className="text-gray-600 text-xs sm:text-sm">7</p>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <h1 className="text-center text-black font-semibold py-8">
                      No Posts Yet
                    </h1>
                  )}
                </div>
              )}

              {selectedDiv == "Media" && (
                <div
                  className={
                    !editButton
                      ? "w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 mt-6 sm:mt-8 opacity-100 z-0"
                      : "w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 mt-6 sm:mt-8 opacity-50 z-0"
                  }
                >
                  {postsData && postsData.length > 0 ? (
                    postsData.map((data) =>
                      data.image_urls[0] != "undefined" ? (
                        <div
                          key={data._id}
                          className="group h-48 sm:h-52 w-full rounded-xl overflow-hidden bg-cover bg-center flex flex-col-reverse hover:bg-black/20 hover:bg-blend-overlay items-end transition-opacity"
                          style={{
                            backgroundImage: `url(${data.image_urls[0]})`,
                          }}
                        >
                          <h1 className="text-white text-xs sm:text-sm hidden px-2.5 py-1.5 bg-black/50 group-hover:inline-block">
                            Posted {moment(data.createdAt).fromNow()}
                          </h1>
                        </div>
                      ) : null,
                    )
                  ) : (
                    <h1 className="col-span-full text-center text-black font-semibold py-8">
                      No Media Used Yet
                    </h1>
                  )}
                </div>
              )}

              {selectedDiv == "Likes" && (
                <div
                  className={
                    !editButton
                      ? "min-h-[300px] w-full flex flex-wrap justify-center gap-6 mt-6 sm:mt-8 opacity-100 z-0"
                      : "min-h-[300px] w-full flex flex-wrap justify-center gap-6 mt-6 sm:mt-8 opacity-50 z-0"
                  }
                >
                  {postsData && postsData.length > 0 ? (
                    postsData.map((data) => (
                      <div key={data._id}>
                        <div></div>
                      </div>
                    ))
                  ) : (
                    <h1 className="text-center text-black font-semibold py-8">
                      No Likes Yet
                    </h1>
                  )}
                </div>
              )}
            </div>
          </div>

          {editButton && (
            <div className="fixed inset-0 z-40 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
              <div className="w-full flex justify-center my-auto">
                <EditProfile data={profile[0]} />
              </div>
            </div>
          )}
        </div>
      )}
      {loading && (
        <div>
          <Loader />
        </div>
      )}
    </div>
  );
};

export default Profile;