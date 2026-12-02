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
    <div className="w-full lg:pl-64 lg:pr-80 xl:pr-96 z-0">
      <div
        className={
          !storyButton && commentSection == "" && share == ""
            ? "w-full px-3 sm:px-6 pt-4 sm:pt-6 lg:pt-8 flex justify-center z-10"
            : "w-full px-3 sm:px-6 pt-4 sm:pt-6 lg:pt-8 flex justify-center opacity-10 z-10"
        }
      >
        <div className="w-full max-w-[600px] min-w-0 flex flex-col gap-5">
          <Story />
          <Posts />
        </div>
        <div
          className={
            !storyButton && commentSection == "" && share == ""
              ? "hidden lg:flex fixed top-8 right-6 xl:right-10 w-72 xl:w-80 max-h-[calc(100vh-2rem)] overflow-y-auto flex-col gap-5 z-20"
              : "hidden lg:flex fixed top-8 right-6 xl:right-10 w-72 xl:w-80 max-h-[calc(100vh-2rem)] overflow-y-auto flex-col gap-5 opacity-10 z-20"
          }
        >
          <Sponsered />
          <ConnectionsTab />
        </div>
      </div>
    </div>
  );
};

export default Feed;