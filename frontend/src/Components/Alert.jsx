import { Check } from "lucide-react";
import React from "react";
import { useSelector } from "react-redux";

const Alert = () => {
  const alertButton = useSelector((state) => state.alertButton.value);
  return (
    <div className="w-full px-4 sm:px-6 flex justify-center fixed top-4 sm:top-8 left-0 z-30 pointer-events-none">
      <div className="bg-white border-2 border-black rounded-xl px-4 sm:px-5 py-2 sm:py-2.5 max-w-md w-fit flex gap-x-3 sm:gap-x-5 items-center shadow-md pointer-events-auto">
        <div className="h-7 w-7 sm:h-8 sm:w-8 shrink-0 bg-green-400 rounded-full flex justify-center items-center">
          <Check color="white" className="w-5 h-5 sm:w-7 sm:h-7" />
        </div>
        <h1 className="text-black font-semibold text-sm sm:text-base break-words">
          {alertButton.payload}
        </h1>
      </div>
    </div>
  );
};

export default Alert;
