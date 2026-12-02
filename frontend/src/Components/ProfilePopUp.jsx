import React, { useState } from "react";
import { Check } from "lucide-react";
import { Edit } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import EditProfile from "./EditProfile";
import { setEditButton } from "../Redux/Slice/editSlice.js";
const ProfilePopUp = () => {
  const editButton = useSelector((state) => state.editButton.value);
  const dispatch = useDispatch();
  const profileData = useSelector((state) => state.profileData.value);
  console.log(profileData);
  return (
    <div className="w-full flex justify-center items-center px-3 sm:px-4">
      {!editButton && (
        <div className="w-full max-w-[384px] p-4 sm:p-5 flex flex-col justify-center bg-white border-2 border-black rounded-xl shadow-lg">
          <div className="flex items-start gap-x-3 sm:gap-x-4">
            <div className="h-8 w-8 sm:h-9 sm:w-9 shrink-0 bg-green-400 rounded-full flex justify-center items-center mt-0.5">
              <Check color="white" className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <h1 className="font-bold text-sm sm:text-base lg:text-lg text-gray-700 leading-snug">
              Please Complete your Profile and start this journey with Gather.
            </h1>
          </div>
          <div className="w-full flex justify-end mt-4">
            <button
              onClick={() => dispatch(setEditButton())}
              className="bg-green-400 text-white text-sm sm:text-base font-semibold rounded-xl px-3.5 py-2 flex gap-x-2 justify-center items-center cursor-pointer"
            >
              <Edit className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
              Complete Profile
            </button>
          </div>
        </div>
      )}

      {editButton && (
        <div className="fixed inset-0 z-40 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
          <div className="w-full flex justify-center my-auto">
            <EditProfile data={profileData.payload[0]} />
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfilePopUp;