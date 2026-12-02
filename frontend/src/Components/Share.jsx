import React, { useState } from "react";
import { switchOffShare } from "../Redux/Slice/shareSlice";
import { useDispatch, useSelector } from "react-redux";
import { X } from "lucide-react";
import { FacebookIcon, FacebookShareButton, LinkedinIcon, LinkedinShareButton, TwitterShareButton, WhatsappIcon, WhatsappShareButton, XIcon } from "react-share";
import { toast } from "react-toastify";

const Share = () => {
  const share = useSelector((state) => state.share.value);
  const dispatch = useDispatch();
  const [link, setLink] = useState(`${window.location.href}/posts/${share.payload}`);
  const shareHandler = () => {
    dispatch(switchOffShare());
  };

  const copyHandler = async() => {
     await navigator.clipboard.writeText(link);
     toast.success("Link Copied");
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="w-full max-w-[500px] bg-white rounded-xl px-4 sm:px-7 md:px-10 py-5 sm:py-7 shadow-xl my-auto">
        <div className="w-full flex items-center justify-between">
          <h1 className="text-lg sm:text-xl font-bold">Share</h1>
          <X
            onClick={shareHandler}
            className="w-5 h-5 sm:w-6 sm:h-6 shrink-0 cursor-pointer"
          />
        </div>
        <div className="mt-5 sm:mt-6">
          <div className="w-full flex flex-wrap justify-around items-center gap-3 sm:gap-4">
            <WhatsappShareButton url={link} className="shrink-0">
              <WhatsappIcon className="w-11 h-11 sm:w-14 sm:h-14" round={true} />
            </WhatsappShareButton>
            <TwitterShareButton url={link} className="shrink-0">
              <XIcon className="w-11 h-11 sm:w-14 sm:h-14" round={true} />
            </TwitterShareButton>
            <FacebookShareButton url={link} className="shrink-0">
              <FacebookIcon className="w-11 h-11 sm:w-14 sm:h-14" round={true} />
            </FacebookShareButton>
            <LinkedinShareButton url={link} className="shrink-0">
              <LinkedinIcon className="w-11 h-11 sm:w-14 sm:h-14" round={true} />
            </LinkedinShareButton>
          </div>
          <div className="mt-5 sm:mt-6 flex items-center gap-2 border-2 border-gray-500 rounded-xl p-1.5 sm:p-2">
            <input
              type="text"
              value={link}
              className="flex-1 min-w-0 px-2 py-1 text-xs sm:text-sm outline-none bg-transparent"
            />
            <button
              type="button"
              className="border-2 border-gray-400 rounded-xl px-3 py-1 text-xs sm:text-sm font-medium shrink-0 cursor-pointer"
              onClick={copyHandler}
            >
              Copy
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Share;