import React from "react";
import { useNavigate } from "react-router";
import { LogOut } from "lucide-react";

const LogOutPage = () => {
  const navigate = useNavigate();
  const logOutHandler = () => {
    localStorage.removeItem("user");
    navigate("/signin");
  };
  return (
    <div className="shrink-0">
      <button
        type="button"
        className="h-fit w-fit border-2 border-red-400 hover:bg-red-50 px-2.5 py-1.5 lg:px-3.5 lg:py-2 rounded-lg flex items-center gap-x-2 cursor-pointer shrink-0"
        onClick={logOutHandler}
      >
        <LogOut color="red" className="w-4 h-4 lg:w-5 lg:h-5 shrink-0" />
        <span className="text-red-500 font-semibold text-xs sm:text-sm lg:text-base whitespace-nowrap">
          Logout
        </span>
      </button>
    </div>
  );
};

export default LogOutPage;