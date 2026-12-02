import React, { useEffect, useState } from "react";
import moment from "moment";
import { Heart, MessageCircle, Share, Share2 } from "lucide-react";
import { Link } from "react-router";
import { Check } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { Edit } from "lucide-react";
import ProfilePopUp from "./ProfilePopUp.jsx";
import { setUserData } from "../Redux/Slice/userDataSlice.js";
import { switchOff, switchOn } from "../Redux/Slice/commentSectionSlice.js";
import CommentSection from "./CommentSection.jsx";
import { switchOffShare, switchOnShare } from "../Redux/Slice/shareSlice.js";
import { toast } from "react-toastify";

const Posts = () => {
  let contentArray = [];
  let idArray = [];
  const [postData, setPostData] = useState([]);
  const [arr, setArr] = useState([]);
  const commentSection = useSelector((state) => state.commentSection.value);
  const share = useSelector((state) => state.share.value);
  const profileData = useSelector((state) => state.profileData.value);
  const editButton = useSelector((state) => state.editButton.value);
  const dispatch = useDispatch();
  const userData = useSelector((state) => state.userData.value);

  const commentSectionHandler = (id) => {
    if (commentSection) dispatch(switchOff());
    else dispatch(switchOn(id));
  };

  const shareHandler = (id) => {
    if (share) dispatch(switchOffShare());
    else dispatch(switchOnShare(id));
  };
  
  const getUsersData = async () => {
    try {
      const response = await fetch(
        `/api/users-data`,
        {
          credentials: "include",
        },
      );
      if (!response.ok) {
        toast.success("Error");
        return;
      }
      const data = await response.json();
      if (data.success) {
        let temp = [];
        dispatch(setUserData(data.result));
        data.result.forEach((info) => {
          idArray.forEach((itr, index) => {
            if (info.posts.includes(itr)) {
              temp[index] = info;
            }
          });
        });

        setArr(temp);
      }
    } catch (error) {
      toast.error("Error");
      return;
    }
  };

  const postReactionHandler = async (id, likes_count) => {
    try {
      let likes = [];
      if (likes_count.includes(localStorage.getItem("email"))) {
        likes = likes_count.filter(
          (itr) => itr != localStorage.getItem("email"),
        );
      } else {
        likes = [...likes_count, localStorage.getItem("email")];
      }

      const response = await fetch(
        `/api/update-likes`,
        {
          method: "PUT",
          body: JSON.stringify({ id, likes }),
          credentials: "include",
          headers: {
            "content-type": "application/json",
          },
        },
      );

      if (!response.ok.ok) return;

      const data = await response.json();

      if (data.success) {
        let index = postData.findIndex((itr) => itr._id == id);
        let arr = postData.filter((itr) => itr._id == id);
        arr[0].likes_count = likes;
        let arr2 = postData.filter((itr) => itr._id != id);
        arr2.splice(index, 0, arr[0]);
        setPostData(arr2);
        return;
      }
      toast.error("Likes Not Updated");
      return;
    } catch (error) {
      toast.error(error.message);
      return;
    }
  };

  const getPostsData = async () => {
    try {
      const response = await fetch(
        `/api/get-posts-data`,
        {
          credentials: "include",
        },
      );
      if (!response.ok) {
        toast.error("Error");
        return;
      }
      const data = await response.json();
      if (data.success) {
        setPostData(data.result.reverse());
        data.result.forEach((info) => {
          if (!idArray.includes(info._id)) idArray.push(info._id);
        });
        getUsersData();
        return;
      } else {
        toast.error("Posts Not Loaded");
        return;
      }
    } catch (error) {
      toast.error(error.message);
      return;
    }
  };

  useEffect(() => {
    getPostsData();
  }, []);

  return (
    <div className="w-full min-w-0 z-0">
      <div className="w-full flex flex-col gap-4 mb-10">
        <div className="w-full">
          {postData.map((data, index) => (
            <div
              key={data._id}
              className="w-full max-w-[660px] bg-white rounded-lg text-black p-4 sm:p-5 my-5 sm:my-8 z-30 overflow-hidden"
            >
              {arr[index] && (
                <div className="w-full">
                  <Link to={`/profile/${arr[index].email}`} className="inline-block max-w-full">
                    <div className="max-w-full p-1.5 sm:p-2 pl-0 rounded-xl flex items-center gap-x-2.5 sm:gap-x-3 hover:bg-gray-100">
                      <img
                        src={
                          arr[index].profile_picture
                            ? arr[index].profile_picture
                            : "../../assets/sample_profile.jpg"
                        }
                        alt=""
                        className="h-11 w-11 sm:h-12 sm:w-12 lg:h-16 lg:w-16 rounded-full object-cover shrink-0"
                      />
                      <div className="min-w-0">
                        <h1 className="font-bold text-sm sm:text-base lg:text-lg truncate">
                          {arr[index].full_name}
                        </h1>
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-gray-600 text-xs lg:text-sm font-semibold">
                          <p className="truncate">@{arr[index].username}</p>
                          <div className="h-1 w-1 rounded-full bg-gray-600 shrink-0"></div>
                          <p className="shrink-0">{moment(data.createdAt).fromNow()}</p>
                        </div>
                      </div>
                    </div>
                  </Link>
                  <div className="hidden">
                    {(contentArray = data.content.split(" "))}
                  </div>
                  <div className="w-full">
                    <div className="w-full my-3 sm:my-5 flex flex-wrap text-black gap-x-1 gap-y-0.5 break-words">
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
                        className="w-full max-h-[520px] h-auto object-cover rounded-lg"
                      />
                    </div>
                  )}
                  <div className="h-0.5 sm:h-1 w-full bg-gray-300 rounded-full my-4 sm:my-5"></div>
                  <div className="flex items-center gap-x-5 sm:gap-x-6">
                    <div
                      onClick={() =>
                        postReactionHandler(data._id, data.likes_count)
                      }
                      className="flex items-center gap-x-2 cursor-pointer"
                    >
                      {data.likes_count.includes(
                        localStorage.getItem("email"),
                      ) ? (
                        <Heart color="red" className="w-5 h-5 sm:w-6 sm:h-6" />
                      ) : (
                        <Heart color="gray" className="w-5 h-5 sm:w-6 sm:h-6" />
                      )}
                    </div>
                    <div
                      onClick={()=>commentSectionHandler(data._id)}
                      className="flex items-center gap-x-2 cursor-pointer"
                    >
                      <MessageCircle color="gray" className="w-5 h-5 sm:w-6 sm:h-6" />
                    </div>
                    <div
                      onClick={()=>shareHandler(data._id)}
                      className="flex items-center gap-x-2 cursor-pointer"
                    >
                      <Share2 color="gray" className="w-5 h-5 sm:w-6 sm:h-6" />
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Posts;