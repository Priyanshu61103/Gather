import React, { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router";
import SignInPage from "./SignInPage";
import Sidebar from "./Sidebar";
import { Check, CheckCheck, Image, Send } from "lucide-react";
import { useSelector } from "react-redux";
import moment from "moment";
import { toast } from "react-toastify";

const MessagePage = () => {
  const { email } = useParams();
  const [senderData, setSenderData] = useState();
  const [messageData, setMessageData] = useState();
  const [receivedMessageData, setReceivedMessageData] = useState();
  const [text, setText] = useState("");
  const [image, setImage] = useState();
  const [changer, setChanger] = useState(false);
  const userData = useSelector((state) => state.userData.value);
  const bottomElementRef = useRef(null);
  const navigate = useNavigate();

  const fetchData = async () => {
    try {
      if (userData != [] && userData.payload && userData.payload != []) {
      const info = {
        email_1: localStorage.getItem("email"),
        email_2: email,
      };

      const response = await fetch(
        `/api/get-messages`,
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
      console.log(data);
      if (data.success) {
        setMessageData(data.result2);
        return;
      }
      toast.error("Messages Not Loaded");
      return;
    }else{
       navigate("/")
    }
    } catch (error) {
      toast.error(error.message);
      return;
    }
  };
  useEffect(() => {
    const arr = userData.payload.filter((data) => data.email === email);
    setSenderData(arr);
    fetchData();
  }, [changer]);

  useEffect(()=>{
     bottomElementRef.current?.scrollIntoView({behavior:"auto"}); 
  },[messageData])

  const submitHandler = async (event) => {
    try {
      event.preventDefault();
      const formData = new FormData();
      formData.append("from_user_email", localStorage.getItem("email"));
      formData.append("to_user_email", email);
      if (!image) {
        if (text == "") {
          alert("Give Data to Send");
          return;
        }
        formData.append("text", text);
        formData.append("media_type", "text");
        setText("");
      }
      if (image) {
        formData.append("message_image", image);
        formData.append("media_type", "image");
        setImage();
      }
      const response = await fetch(
        `/api/post-message`,
        {
          method: "POST",
          credentials: "include",
          body: formData,
        },
      );

      if (!response.ok) return;
      const data = await response.json();
      if (data.success) {
        setChanger(true);
        return;
      }

      toast.error("Message Not Sent.");
      return;
    } catch (error) {
      toast.error(error.message);
      return;
    }
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-gray-100">
      <div className="min-h-screen w-full flex flex-col lg:pl-64 bg-gray-100">
        <Sidebar />

        <div className="w-full bg-gray-200 px-4 sm:px-6 lg:px-10 py-3 mt-16 lg:mt-0 border-b-2 border-gray-400 shrink-0">
          <div>
            {senderData &&
              senderData.map((data) => (
                <div key={data._id}>
                  <div className="max-w-full flex items-center gap-x-3 min-w-0">
                    <img
                      src={
                        data.profile_picture
                          ? data.profile_picture
                          : "../../assets/sample_profile.jpg"
                      }
                      alt=""
                      className="h-11 w-11 sm:h-12 sm:w-12 rounded-full object-cover shrink-0"
                    />
                    <div className="min-w-0">
                      <h1 className="font-semibold text-base sm:text-lg truncate">
                        {data.full_name}
                      </h1>
                      <div className="flex items-center gap-x-2 text-gray-600 text-xs sm:text-sm font-semibold">
                        <p className="truncate">@{data.username}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>

        <div className="flex-1 w-full px-3 sm:px-6 lg:px-12 pt-4 sm:pt-6 pb-28">
          <div className="w-full max-w-4xl mx-auto">
            {messageData &&
              messageData.map((data) => (
                <div key={data._id} className="my-2.5 sm:my-4">
                  <div
                    className={
                      data.from_user_email == localStorage.getItem("email")
                        ? "flex justify-start"
                        : "flex justify-end"
                    }
                  >
                    {data.media_type == "text" ? (
                      <div
                        className={
                          data.from_user_email == localStorage.getItem("email")
                            ? "max-w-[82%] sm:max-w-[70%] md:max-w-[60%] text-sm sm:text-base rounded-lg bg-green-100 px-3.5 py-2.5 lg:p-4 break-words"
                            : "max-w-[82%] sm:max-w-[70%] md:max-w-[60%] text-sm sm:text-base rounded-lg bg-white px-3.5 py-2.5 lg:p-4 break-words"
                        }
                      >
                        <h1 className="break-words">{data.text}</h1>
                        <div className="flex items-center gap-x-1.5 text-[11px] sm:text-xs text-gray-600 justify-end mt-1.5">
                          <span>{moment(data.createdAt).format("hh:mm A")}</span>
                          {data.from_user_email ==
                            localStorage.getItem("email") &&
                            (data.seen ? (
                              <CheckCheck color="blue" size="16" className="shrink-0" />
                            ) : (
                              <CheckCheck color="gray" size="16" className="shrink-0" />
                            ))}
                        </div>
                      </div>
                    ) : (
                      <div className="max-w-[75%] sm:max-w-[55%] md:max-w-[40%]">
                        <img
                          src={data.media_url}
                          alt=""
                          className="w-full max-h-64 h-auto object-cover rounded-lg"
                        />
                        <p className="flex items-center gap-x-1.5 text-[11px] sm:text-xs text-gray-600 justify-end mt-1.5">
                          <span>{moment(data.createdAt).format("hh:mm A")}</span>
                          {data.from_user_email ==
                            localStorage.getItem("email") &&
                            (data.seen ? (
                              <CheckCheck color="blue" size="16" className="shrink-0" />
                            ) : (
                              <CheckCheck color="gray" size="16" className="shrink-0" />
                            ))}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
          </div>
          <div ref={bottomElementRef} className="h-2"></div>
        </div>

        <div className="fixed bottom-3 sm:bottom-4 left-0 right-0 lg:left-64 px-3 sm:px-6 lg:px-12 z-30 pointer-events-none">
          <div className="w-full max-w-4xl mx-auto h-14 sm:h-16 bg-white rounded-full border-2 px-3 sm:px-5 py-2 flex items-center justify-between gap-2 shadow-sm pointer-events-auto">
            <input
              type="text"
              placeholder="Type a message..."
              onChange={(event) => setText(event.target.value)}
              value={text}
              className="flex-1 min-w-0 text-sm sm:text-base outline-none bg-transparent placeholder:font-light"
            />
            <div className="flex items-center gap-x-2.5 sm:gap-x-4 shrink-0">
              <button type="button" className="cursor-pointer shrink-0">
                <label htmlFor="post-image" className="cursor-pointer flex items-center justify-center">
                  <Image className="w-5 h-5 sm:w-6 sm:h-6" />
                </label>
                <input
                  type="file"
                  onChange={(event) => setImage(event.target.files[0])}
                  id="post-image"
                  className="hidden"
                />
              </button>
              <button
                type="button"
                onClick={submitHandler}
                className="h-10 w-10 sm:h-12 sm:w-12 shrink-0 flex justify-center items-center bg-black rounded-full cursor-pointer"
              >
                <Send color="white" className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MessagePage;