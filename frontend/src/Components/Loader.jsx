import React from "react";
import Sidebar from "./Sidebar";

const Loader = () => {
  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-gray-200">
      <Sidebar />
      <div className="min-h-screen lg:pl-64 pt-16 lg:pt-0 px-4 flex justify-center items-center">
        <div className="h-12 w-12 sm:h-14 sm:w-14 border-4 rounded-full border-blue-200 border-t-blue-500 animate-spin shrink-0"></div>
      </div>
    </div>
  );
};

export default Loader;