import React, { useState } from "react";
import { ArrowBigLeft } from "lucide-react";
import { Text } from "lucide-react";
import { Upload } from "lucide-react";
import { Sparkle } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { switchOff } from "../Redux/Slice/storySlice";
import { useNavigate } from "react-router";
import { setAlertButton } from "../Redux/Slice/alertButtonSlice";
import Alert from "./Alert";
const CreateStory = () => {
  const bgColor = [
    "#134CAE",
    "rgb(95, 77, 255)",
    "rgb(255, 67, 208)",
    "rgb(255, 67, 67)",
    "rgb(255, 230, 0)",
    "rgb(112, 206, 5)",
  ];
  const textColor = [
    "#D7DBE4",
    "#DDBAFF",
    "#FFB8E4",
    "#FF8B8B",
    "rgb(255, 245, 151)",
    "rgb(211, 255, 160)",
  ];
  const dispatch = useDispatch();
  const [index, setIndex] = useState(0);
  const [textBox, setTextBox] = useState(true);
  const [text, setText] = useState("");
  const [upload, setUpload] = useState(null);
  const profileData = useSelector((state) => state.profileData.value);
  const alertButton = useSelector((state) => state.alertButton.value);
  const navigate = useNavigate();
  const colorHandler = (itr) => {
    setIndex(itr);
  };

  const boxHandler = () => {
    setTextBox(!textBox);
  };

  const storyHandler = async (event) => {
    try {
      event.preventDefault();
      if (text.trim() == "" && !upload) {
        alert("Please Attach Something to Upload");
        return;
      }
      const formData = new FormData();
      formData.append("user", profileData.payload[0].email);
      if (textBox) {
        formData.append("content", text);
        formData.append("media_type", "text");
      } else {
        formData.append("media_url", upload);
        if (upload.type == "video/mp4" || upload.type == "video/mp3")
          formData.append("media_type", "video");
        else formData.append("media_type", "image");
      }
      formData.append("background_color", bgColor[index]);

      const response = await fetch(`/api/create-story`, {
        credentials: "include",
        method: "POST",
        body: formData,
      });

      if (!response) return;

      const data = await response.json();
      if (data.success) {
        console.log(data.result);
        //alert("Story Posted Successfully");
        setTimeout(() => {
          dispatch(setAlertButton(""));
          dispatch(switchOff());
        }, 5000);
        dispatch(setAlertButton("Story Posted Successfully"));
      } else {
        alert("Story Not Posted Successfully");
        return;
      }
    } catch (error) {
      alert(error.message);
      return;
    }
  };
  return (
    <div className="fixed inset-0 z-50 flex justify-center items-start sm:items-center overflow-y-auto px-3 sm:px-6 py-6 sm:py-8">
      <div className="w-full max-w-[515px] my-auto">
        {alertButton.payload != "" && alertButton.payload && (
          <div className="mb-3 z-20">
            <Alert />
          </div>
        )}
        <div className="w-full">
          <div className="h-11 sm:h-12 w-full flex items-center justify-between mb-3">
            <button
              type="button"
              onClick={() => dispatch(switchOff())}
              className="p-1.5 rounded-lg hover:bg-black/10 shrink-0 cursor-pointer"
            >
              <ArrowBigLeft className="w-6 h-6 shrink-0" />
            </button>
            <h1 className="text-gray-600 font-bold text-base sm:text-lg">
              Create Story
            </h1>
            <div className="w-9 shrink-0"></div>
          </div>
          <form action="" onSubmit={storyHandler} className="w-full">
            <textarea
              name=""
              id=""
              rows="9"
              placeholder="What's on your mind ?"
              className="w-full rounded-lg p-3 sm:p-5 text-sm sm:text-base placeholder:text-base sm:placeholder:text-lg placeholder:font-semibold outline-none resize-none"
              style={{
                backgroundColor: `${bgColor[index]}`,
                "--placeholder-color": textColor[index],
              }}
              onChange={(event) => setText(event.target.value)}
            ></textarea>
            <div className="flex flex-wrap mt-3 gap-2">
              {bgColor.map((color, itr) => (
                <button
                  type="button"
                  key={color}
                  onClick={() => colorHandler(itr)}
                  className="h-8 w-8 sm:h-10 sm:w-10 rounded-full border-2 border-black shrink-0 cursor-pointer"
                  style={{ backgroundColor: `${color}` }}
                ></button>
              ))}
            </div>
            {textBox && (
              <div className="flex flex-col sm:flex-row my-5 sm:my-8 gap-3 sm:gap-4 w-full">
                <button
                  type="button"
                  className="h-12 sm:h-14 flex-1 min-w-0 px-3 bg-white text-black font-semibold flex gap-x-2 justify-center items-center text-base sm:text-xl rounded-lg cursor-pointer"
                >
                  <Text color="black" className="w-5 h-5 shrink-0" />
                  <span>Text</span>
                </button>
                <label
                  htmlFor="photo-video"
                  className="h-12 sm:h-14 flex-1 min-w-0 px-3 bg-black text-white font-semibold flex gap-x-2 justify-center items-center text-base sm:text-xl rounded-lg cursor-pointer"
                >
                  <Upload className="w-5 h-5 shrink-0" />
                  <span>Photo/Video</span>
                </label>
              </div>
            )}
            {!textBox && (
              <div className="flex flex-col sm:flex-row my-5 sm:my-8 gap-3 sm:gap-4 w-full">
                <button
                  type="button"
                  onClick={boxHandler}
                  className="h-12 sm:h-14 flex-1 min-w-0 px-3 bg-black text-white font-semibold flex gap-x-2 justify-center items-center text-base sm:text-xl rounded-lg cursor-pointer"
                >
                  <Text className="w-5 h-5 shrink-0" />
                  <span>Text</span>
                </button>
                <label className="h-12 sm:h-14 flex-1 min-w-0 px-3 bg-white text-black font-semibold flex gap-x-2 justify-center items-center text-base sm:text-xl rounded-lg cursor-pointer">
                  <Upload color="black" className="w-5 h-5 shrink-0" />
                  <span>Photo/Video</span>
                </label>
              </div>
            )}
            <input
              type="file"
              onClick={boxHandler}
              onChange={(event) => {
                setUpload(event.target.files[0]);
              }}
              name="photo-video"
              id="photo-video"
              className="hidden"
            />
            <div className="w-full">
              <button className="h-12 sm:h-14 px-4 w-full rounded-lg text-base sm:text-lg font-semibold flex justify-center gap-x-2 text-gray-200 items-center bg-purple-600 cursor-pointer">
                <Sparkle className="w-5 h-5 shrink-0" />
                <span>Create Story</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateStory;