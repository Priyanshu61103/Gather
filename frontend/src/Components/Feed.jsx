import React from "react";
import Story from "./Story";
import Sponsered from "./Sponsered";
import { useSelector } from "react-redux";
import Posts from "./Posts";
import { Check } from "lucide-react";
import ConnectionsTab from "./ConnectionsTab";

const Feed = () => {
  const storyButton = useSelector((state) => state.storyButton.value);
  const commentSection = useSelector((state) => state.commentSection.value);
  const share = useSelector((state) => state.share.value);
  return (
    <div className="w-full lg:pl-64 z-0">
      <div
        className={
          !storyButton && commentSection == "" && share == ""
            ? "w-full max-w-[1040px] mx-auto px-3 sm:px-6 pt-4 sm:pt-6 lg:pt-8 flex flex-col lg:flex-row items-center lg:items-start justify-center gap-6 xl:gap-8 z-10"
            : "w-full max-w-[1040px] mx-auto px-3 sm:px-6 pt-4 sm:pt-6 lg:pt-8 flex flex-col lg:flex-row items-center lg:items-start justify-center gap-6 xl:gap-8 opacity-10 z-10"
        }
      >
        <div className="w-full max-w-[600px] min-w-0 flex flex-col gap-5">
          <Story />
          <Posts />
        </div>
        <div className="hidden lg:flex flex-col gap-5 w-72 xl:w-80 shrink-0 sticky top-8">
          <Sponsered />
          <ConnectionsTab />
        </div>
      </div>
    </div>
  );
};

export default Feed;