import React, { useEffect, useState } from "react";
import Sidebar from "./Sidebar";
import Sponsered from "./Sponsered";
import RecentMessages from "./ConnectionsTab";
import { useDispatch, useSelector } from "react-redux";
import { setProfileData } from "../Redux/Slice/profileDataSlice";
import { setUserProfileData } from "../Redux/Slice/userProfileDataSlice";
import { useParams } from "react-router";
import { setUserData } from "../Redux/Slice/userDataSlice";
import { Link } from "react-router";
import moment from "moment";
import {
  Heart,
  MessageCircle,
  Send,
  Share2,
  ThumbsDown,
  ThumbsUp,
} from "lucide-react";
import { switchOff, switchOn } from "../Redux/Slice/commentSectionSlice";
import { switchOffShare, switchOnShare } from "../Redux/Slice/shareSlice";
import CommentSection from "./CommentSection";
import Share from "./Share";
import Loader from "./Loader";
import { toast } from "react-toastify";
const CurrentPost = () => {
  const userProfileData = useSelector((state) => state.userProfileData.value);
  const profileData = useSelector((state) => state.profileData.value);
  const [postData, setPostData] = useState([]);
  const dispatch = useDispatch();
  const { id } = useParams();
  const emailId = localStorage.getItem("email");
  let contentArray = [];
  const [arr, setArr] = useState([]);
  const commentSection = useSelector((state) => state.commentSection.value);
  const share = useSelector((state) => state.share.value);
  const editButton = useSelector((state) => state.editButton.value);
  const userData = useSelector((state) => state.userData.value);
  const [text, setText] = useState("");
  const [changer, setChanger] = useState(false);
  const [comments, setComments] = useState([]);
  const [email, setEmail] = useState([]);
  const [dataArr, setDataArr] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const commentSectionHandler = (id) => {
    if (commentSection) dispatch(switchOff());
    else dispatch(switchOn(id));
  };

  const shareHandler = (id) => {
    if (share) dispatch(switchOffShare());
    else dispatch(switchOnShare(id));
  };

  const getUserData = async () => {
    try {
      const response = await fetch(
        `/api/users-data`,
        {
          credentials: "include",
        },
      );
      if (!response) {
        toast.error("Error");
        return;
      }
      const data = await response.json();
      if (data.success) {
        let temp = [];
        dispatch(setUserData(data.result));
        data.result.forEach((info) => {
          if (info.posts.includes(id)) {
            temp[0] = info;
          }
        });

        setArr(temp);
      }
    } catch (error) {
      console.log(error.message);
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

      if (!response) return;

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

  const getPost = async () => {
    try {
      const response = await fetch(
        `/api/get-post/${id}`,
        {
          credentials: "include",
        },
      );

      if (!response) return;

      const data = await response.json();
      if (data.success) {
        setPostData(data.result);
        getUserData();
        return;
      }
      toast.error("Post Not Loaded");
      return;
    } catch (error) {
      toast.error(error.message);
      return;
    }
  };

  const getProfileData = async () => {
    try {
      const response = await fetch(
        `/api/profile`,
        {
          credentials: "include",
          method: "POST",
          body: JSON.stringify({ email: emailId }),
          headers: {
            "content-type": "application/json",
          },
        },
      );
      if (!response) {
        toast.error("Error");
        return;
      }
      const data = await response.json();
      if (data.success) {
        dispatch(setProfileData(data.result));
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

  const likesHandler = async (id) => {
    try {
      let index = comments.findIndex((itr) => itr._id == id);
      let arr = comments.find((itr) => itr._id == id);
      let arr3 = comments.filter((itr) => itr._id != id);
      console.log("Array:", arr);
      if (arr.likes_count.includes(localStorage.getItem("email"))) {
        let arr2 = arr.likes_count.filter(
          (itr) => itr != localStorage.getItem("email"),
        );
        arr.likes_count = arr2;
      } else {
        arr.likes_count = [...arr.likes_count, localStorage.getItem("email")];
        if (arr.dislikes_count.includes(localStorage.getItem("email"))) {
          let arr4 = arr.dislikes_count.filter(
            (itr) => itr != localStorage.getItem("email"),
          );
          arr.dislikes_count = arr4;
        }
      }
      arr3.splice(index, 0, arr);
      setComments(arr3);

      const response = await fetch(
        `/api/update-comment`,
        {
          method: "PUT",
          body: JSON.stringify(arr),
          credentials: "include",
          headers: {
            "content-type": "application/json",
          },
        },
      );

      if (!response) return;

      const data = await response.json();
      if (data.success) {
        return;
      }
      toast.error("Not Updated");
      return;
    } catch (error) {
      toast.error(error.message);
      return;
    }
  };

  const dislikesHandler = async (id) => {
    try {
      let index = comments.findIndex((itr) => itr._id == id);
      let arr = comments.find((itr) => itr._id == id);
      let arr3 = comments.filter((itr) => itr._id != id);
      if (arr.dislikes_count.includes(localStorage.getItem("email"))) {
        let arr2 = arr.dislikes_count.filter(
          (itr) => itr != localStorage.getItem("email"),
        );
        arr.dislikes_count = arr2;
      } else {
        arr.dislikes_count = [
          ...arr.dislikes_count,
          localStorage.getItem("email"),
        ];
        if (arr.likes_count.includes(localStorage.getItem("email"))) {
          let arr4 = arr.likes_count.filter(
            (itr) => itr != localStorage.getItem("email"),
          );
          arr.likes_count = arr4;
        }
      }
      arr3.splice(index, 0, arr);
      console.log(arr);
      setComments(arr3);

      const response = await fetch(
        `/api/update-comment`,
        {
          method: "PUT",
          body: JSON.stringify(arr),
          credentials: "include",
          headers: {
            "content-type": "application/json",
          },
        },
      );

      if (!response) return;

      const data = await response.json();
      if (data.success) {
        return;
      }
      toast.error("Not Updated");
      return;
    } catch (error) {
      toast.error(error.message);
      return;
    }
  };

  const dataSetter = (arr) => {
    let arr2 = [];
    arr.map((itr) => {
      let temp = userData.payload.filter((it) => it.email == itr);
      arr2 = [...arr2, temp];
    });
    setDataArr(arr2);
  };

  const getComments = async () => {
    try {
      const response = await fetch(
        `/api/get-comments/${id}`,
        {
          method: "GET",
          credentials: "include",
        },
      );

      if (!response) return;

      const data = await response.json();

      if (data.success) {
        console.log(data);
        setComments(data.result);
        let arr = [];
        data.result.map((itr) => {
          arr = [...arr, itr.from_user_email];
        });
        setEmail(arr);
        dataSetter(arr);
        return;
      }
      toast.error("Comments Not Loaded");
      return;
    } catch (error) {
      console.log(error.message);
      return;
    }
  };

  useEffect(() => {
    getComments();
  }, [changer]);

  const submitHandler = async (event) => {
    try {
      event.preventDefault();
      if (text == "") return;
      const info = {
        post_id: commentSection.payload,
        from_user_email: userProfileData.payload[0].email,
        text: text,
      };

      console.log(info);

      const response = await fetch(
        `/api/add-comment`,
        {
          method: "POST",
          body: JSON.stringify(info),
          credentials: "include",
          headers: {
            "content-type": "application/json",
          },
        },
      );

      if (!response) return;

      const data = await response.json();

      if (data.success) {
        toast.success("Comment Added");
        setChanger(true);
        setText("");
        return;
      }
      toast.error("Comment Not Added");
      return;
    } catch (error) {
      console.log(error.message);
      return;
    }
  };

  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
    }, 10000);
    setIsLoading(true);
    getProfileData();
    getPost();
  }, []);

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-gray-200">
      {!isLoading && (
        <div className="min-h-screen w-full bg-gray-200">
          <Sidebar />
          <div
            className={
              commentSection == "" && share == ""
                ? "min-h-screen lg:ml-64 lg:pr-80 xl:pr-96 pt-20 pb-12 px-3 sm:px-6 lg:pt-8 z-10"
                : "min-h-screen lg:ml-64 lg:pr-80 xl:pr-96 pt-20 pb-12 px-3 sm:px-6 lg:pt-8 opacity-10 z-10"
            }
          >
            <div className="w-full max-w-[660px] mx-auto min-w-0">
              <div
                key={postData._id}
                className="w-full bg-white rounded-xl text-black p-4 sm:p-5 shadow-xs overflow-hidden z-30"
              >
                {arr[0] && (
                  <div className="w-full">
                    <Link to={`/profile/${arr[0].email}`} className="inline-block max-w-full">
                      <div className="max-w-full p-1.5 sm:p-2 pl-0 rounded-xl flex items-center gap-x-2.5 sm:gap-x-3 hover:bg-gray-100">
                        <img
                          src={
                            arr[0].profile_picture
                              ? arr[0].profile_picture
                              : "../../assets/sample_profile.jpg"
                          }
                          alt=""
                          className="h-11 w-11 sm:h-12 sm:w-12 lg:h-14 lg:w-14 rounded-full object-cover shrink-0"
                        />
                        <div className="min-w-0">
                          <h1 className="font-bold text-sm sm:text-base lg:text-lg truncate">
                            {arr[0].full_name}
                          </h1>
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-gray-600 text-xs lg:text-sm font-semibold">
                            <p className="truncate">@{arr[0].username}</p>
                            <div className="h-1 w-1 rounded-full bg-gray-600 shrink-0"></div>
                            <p className="shrink-0">{moment(postData.createdAt).fromNow()}</p>
                          </div>
                        </div>
                      </div>
                    </Link>
                    <div className="hidden">
                      {(contentArray = postData.content.split(" "))}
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
                    {postData.post_type != "text" && (
                      <div className="w-full overflow-hidden rounded-lg">
                        <img
                          src={postData.image_urls[0]}
                          alt=""
                          className="w-full max-h-[500px] h-auto object-cover rounded-lg"
                        />
                      </div>
                    )}
                    <div className="h-0.5 w-full bg-gray-300 rounded-full my-4"></div>
                    <div className="flex items-center gap-x-5 sm:gap-x-6">
                      <div
                        onClick={() =>
                          postReactionHandler(
                            postData._id,
                            postData.likes_count,
                          )
                        }
                        className="flex items-center gap-x-2 cursor-pointer"
                      >
                        {postData.likes_count.includes(
                          localStorage.getItem("email"),
                        ) ? (
                          <Heart color="red" className="w-5 h-5 sm:w-6 sm:h-6" />
                        ) : (
                          <Heart color="gray" className="w-5 h-5 sm:w-6 sm:h-6" />
                        )}
                      </div>
                      <div
                        onClick={() => commentSectionHandler(postData._id)}
                        className="flex items-center gap-x-2 cursor-pointer"
                      >
                        <MessageCircle color="gray" className="w-5 h-5 sm:w-6 sm:h-6" />
                      </div>
                      <div
                        onClick={() => shareHandler(postData._id)}
                        className="flex items-center gap-x-2 cursor-pointer"
                      >
                        <Share2 color="gray" className="w-5 h-5 sm:w-6 sm:h-6" />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="w-full mt-5 sm:mt-6">
                <div className="w-full flex items-center gap-2.5 sm:gap-4 min-w-0">
                  {userProfileData && userProfileData.payload && (
                    <img
                      src={userProfileData.payload[0].profile_picture}
                      className="h-10 w-10 sm:h-12 sm:w-12 lg:h-14 lg:w-14 rounded-full object-cover shrink-0"
                    />
                  )}
                  <form
                    onSubmit={submitHandler}
                    className="flex-1 min-w-0 flex items-center gap-2 sm:gap-3"
                  >
                    <input
                      onChange={(event) => setText(event.target.value)}
                      value={text}
                      type="text"
                      id="comment"
                      placeholder="Post your Comment..."
                      className="flex-1 min-w-0 h-11 sm:h-12 text-sm sm:text-base outline-none bg-transparent border-b-2 border-black px-2"
                    />
                    <button
                      type="submit"
                      className="h-11 w-11 sm:h-12 sm:w-12 shrink-0 flex justify-center items-center bg-black hover:bg-neutral-800 rounded-full cursor-pointer"
                    >
                      <Send color="white" className="w-4 h-4 sm:w-5 sm:h-5" />
                    </button>
                  </form>
                </div>

                <h1 className="mt-6 sm:mt-8 mb-3 font-bold text-base sm:text-xl">
                  {comments.length} Comments
                </h1>

                <div className="w-full">
                  {comments.map((data, index) => (
                    <div
                      key={data._id}
                      className="w-full mb-4 pb-4 border-b-2 border-gray-300"
                    >
                      {dataArr != [] && (
                        <div className="w-full flex items-start gap-x-2.5 sm:gap-x-3 min-w-0">
                          {dataArr[index] && dataArr[index][0] && (
                            <>
                              <img
                                src={dataArr[index][0].profile_picture}
                                className="h-9 w-9 sm:h-11 sm:w-11 rounded-full object-cover shrink-0"
                              />
                              <div className="min-w-0 flex-1">
                                <div className="flex flex-wrap items-center gap-x-2 sm:gap-x-3 gap-y-0.5">
                                  <h1 className="font-bold text-xs sm:text-sm lg:text-base truncate">
                                    {dataArr[index][0].full_name}
                                  </h1>
                                  <p className="font-light text-xs text-gray-600 shrink-0">
                                    {moment(data.createdAt).fromNow()}
                                  </p>
                                </div>
                                <h1 className="text-xs sm:text-sm lg:text-base mt-1 break-words">
                                  {data.text}
                                </h1>
                                <div className="flex items-center gap-x-6 sm:gap-x-10 mt-2">
                                  <ThumbsUp
                                    size={16}
                                    className="cursor-pointer shrink-0"
                                    color={
                                      data.likes_count.includes(
                                        localStorage.getItem("email"),
                                      )
                                        ? "blue"
                                        : "black"
                                    }
                                    onClick={() => likesHandler(data._id)}
                                  />
                                  <ThumbsDown
                                    size={16}
                                    className="cursor-pointer shrink-0"
                                    color={
                                      data.dislikes_count.includes(
                                        localStorage.getItem("email"),
                                      )
                                        ? "red"
                                        : "black"
                                    }
                                    onClick={() => dislikesHandler(data._id)}
                                  />
                                </div>
                              </div>
                            </>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div
              className={
                commentSection == "" && share == ""
                  ? "hidden lg:flex fixed top-8 right-6 xl:right-10 w-72 xl:w-80 max-h-[calc(100vh-2rem)] overflow-y-auto flex-col gap-5 z-20"
                  : "hidden lg:flex fixed top-8 right-6 xl:right-10 w-72 xl:w-80 max-h-[calc(100vh-2rem)] overflow-y-auto flex-col gap-5 opacity-10 z-20"
              }
            >
              <Sponsered />
              <RecentMessages />
            </div>
          </div>

          <div>
            {commentSection != "" && <CommentSection />}
            {share != "" && <Share />}
          </div>
        </div>
      )}

      {isLoading && <Loader />}
    </div>
  );
};

export default CurrentPost;