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
    <div className="w-full z-0">
      <div
        className={
          !storyButton && commentSection == "" && share == ""
            ? "w-full max-w-6xl mx-auto px-3 sm:px-6 lg:pl-80 lg:pr-6 pt-4 sm:pt-6 lg:pt-10 flex flex-col xl:flex-row items-center xl:items-start justify-center xl:justify-start gap-6 z-10"
            : "w-full max-w-6xl mx-auto px-3 sm:px-6 lg:pl-80 lg:pr-6 pt-4 sm:pt-6 lg:pt-10 flex flex-col xl:flex-row items-center xl:items-start justify-center xl:justify-start gap-6 opacity-10 z-10"
        }
      >
        <div className="w-full max-w-[660px] min-w-0 flex flex-col">
          <Story />
          <Posts />
        </div>
        <div className="hidden xl:flex flex-col gap-4 w-72 shrink-0 sticky top-6">
          <Sponsered />
          <ConnectionsTab />
        </div>
      </div>
    </div>
  );
};

export default Feed;