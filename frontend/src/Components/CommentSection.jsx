import { Send, ThumbsDown, ThumbsUp, X } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { switchOff, switchOn } from "../Redux/Slice/commentSectionSlice";
import moment from "moment";
import {toast} from "react-toastify";

const CommentSection = () => {
  const commentSection = useSelector((state) => state.commentSection.value);
  const userProfileData = useSelector((state) => state.userProfileData.value);
  const userData = useSelector((state) => state.userData.value);
  const [text, setText] = useState("");
  const [changer, setChanger] = useState(false);
  const [comments, setComments] = useState([]);
  const [email, setEmail] = useState([]);
  const [dataArr, setDataArr] = useState([]);
  const dispatch = useDispatch();

  const commentSectionHandler = () => {
    dispatch(switchOff());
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

      if (!response.ok) return;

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

      if (!response.ok) return;

      const data = await response.json();
      if (data.success) {
        return;
      }
      alert("Not Updated");
      return;
    } catch (error) {
      alert(error.message);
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
        `/api/get-comments/${commentSection.payload}`,
        {
          method: "GET",
          credentials: "include",
        },
      );

      if (!response.ok) return;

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
      alert("Comments Not Loaded");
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

      if (!response.ok) return;

      const data = await response.json();

      if (data.success) {
        alert("Comment Added");
        setChanger(true);
        setText("");
        return;
      }
      alert("Comment Not Added");
      return;
    } catch (error) {
      console.log(error.message);
      return;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 md:p-6 bg-black/40 overflow-y-auto">
      <div className="w-full max-w-[500px] max-h-[85vh] sm:max-h-[540px] bg-white rounded-xl flex flex-col overflow-hidden shadow-xl">
        <div className="px-4 sm:px-6 md:px-10 pt-4 sm:pt-6 pb-2 flex justify-end shrink-0">
          <X
            onClick={commentSectionHandler}
            className="cursor-pointer shrink-0"
          />
        </div>

        <div className="px-4 sm:px-6 md:px-10 flex items-center gap-2.5 sm:gap-4 shrink-0">
          <div className="shrink-0">
            <img
              src={userProfileData.payload[0].profile_picture}
              className="h-10 w-10 sm:h-12 sm:w-12 lg:h-16 lg:w-16 rounded-full object-cover"
            />
          </div>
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
              className="flex-1 min-w-0 outline-none border-b-2 border-black py-1.5 sm:py-2 px-1 text-sm sm:text-base"
            />
            <button className="h-10 w-10 sm:h-12 sm:w-12 lg:h-14 lg:w-14 shrink-0 flex justify-center items-center bg-black rounded-full cursor-pointer">
              <Send color="white" className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </form>
        </div>

        <h1 className="px-4 sm:px-6 md:px-10 pt-4 sm:pt-6 pb-2 font-bold text-lg sm:text-xl shrink-0">
          {comments.length} Comments
        </h1>

        <div className="px-4 sm:px-6 md:px-10 pb-6 pt-2 overflow-y-auto flex-1 min-h-0">
          {comments.map((data, index) => (
            <div
              key={data._id}
              className="mb-4 sm:mb-5 pb-3 sm:pb-4 border-b-2 border-gray-400 last:border-b-0 last:mb-0"
            >
              {dataArr != [] && (
                <div className="flex items-start gap-2.5 sm:gap-3">
                  <img
                    src={dataArr[index][0].profile_picture}
                    className="h-9 w-9 sm:h-12 sm:w-12 rounded-full object-cover shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-x-2 sm:gap-x-4 gap-y-0.5">
                      <h1 className="font-bold text-sm sm:text-base break-words">
                        {dataArr[index][0].full_name}
                      </h1>
                      <p className="font-light text-xs sm:text-sm shrink-0">
                        {moment(data.createdAt).fromNow()}
                      </p>
                    </div>
                    <p className="text-sm sm:text-base break-words mt-0.5">
                      {data.text}
                    </p>
                    <div className="flex items-center gap-8 sm:gap-12 mt-2">
                      <ThumbsUp
                        size={16}
                        color={
                          data.likes_count.includes(
                            localStorage.getItem("email"),
                          )
                            ? "blue"
                            : "black"
                        }
                        onClick={() => likesHandler(data._id)}
                        className="cursor-pointer shrink-0"
                      />
                      <ThumbsDown
                        size={16}
                        color={
                          data.dislikes_count.includes(
                            localStorage.getItem("email"),
                          )
                            ? "red"
                            : "black"
                        }
                        onClick={() => dislikesHandler(data._id)}
                        className="cursor-pointer shrink-0"
                      />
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

export default CommentSection;