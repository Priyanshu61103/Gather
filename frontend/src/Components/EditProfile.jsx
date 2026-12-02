import { Edit } from "lucide-react";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setEditButton } from "../Redux/Slice/editSlice";
import { setAlertButton } from "../Redux/Slice/alertButtonSlice";
import Alert from "./Alert";
import {toast} from "react-toastify";

const EditProfile = ({ data }) => {
  const [editData, setEditData] = useState(data);
  const dispatch = useDispatch();
  const updateData = async () => {
    const formData = new FormData();
    if(editData.full_name.trim() === editData.username.trim()){
      toast.error("Username and Full Name cannot be same");
       return;
    }
    formData.append("bio", editData.bio);
    formData.append("connections", editData.connections);
    formData.append("location", editData.location);
    formData.append("full_name", editData.full_name);
    formData.append("username", editData.username);
    formData.append("followers", editData.followers);
    formData.append("following", editData.following);
    formData.append("profile_picture", editData.profile_picture);
    formData.append("cover_photo", editData.cover_photo);
    formData.append("createdAt", editData.createdAt);
    formData.append("email", editData.email);
    formData.append("isverified", editData.isverified);
    formData.append("posts", editData.posts);
    formData.append("stories", editData.stories);
    formData.append("updatedAt", editData.updatedAt);
    formData.append("_id", editData._id);
    console.log(Object.fromEntries(formData.entries()));
    try {
      const response = await fetch(`/api/profile/update-data`, {
        method: "POST",
        body: formData,
        credentials: "include",
      });
      if (!response.ok) {
        console.log("Error.....");
        return;
      }

      const data = await response.json();
      console.log(data);
      if (data.success) {
        localStorage.setItem("user", editData.username);
        localStorage.setItem("name", editData.full_name);
        dispatch(setAlertButton("Profile Updated"));
        toast.success("Profile Updated");
        return;
      } else {
        dispatch(setAlertButton("Profile Not Updated"));
        toast.error("Profile Not Updated");
        return;
      }
    } catch (error) {
      dispatch(setAlertButton(error.message));
      toast.error(error.message);
      return;
    }
  };

  const submitHandler = (event) => {
    event.preventDefault();
    updateData();
    dispatch(setEditButton());
  };

  const cancelHandler = (event) => {
    event.preventDefault();
    dispatch(setEditButton());
  };

  return (
    <div className="w-full max-w-xl max-h-[85vh] overflow-y-auto rounded-xl bg-white p-4 sm:p-6 shadow-xl">
      <div className="w-full">
        <h1 className="text-xl sm:text-2xl font-bold">Edit Profile</h1>
        <form encType="multipart/form-data" className="w-full">
          <div className="mt-4 sm:mt-5">
            <h1 className="font-semibold text-sm sm:text-base mb-2">Profile Picture</h1>
            <label
              htmlFor="profile-photo"
              className="group h-20 w-20 sm:h-24 sm:w-24 flex justify-center items-center rounded-full bg-center transition-opacity border-0 opacity-100 hover:opacity-70 cursor-pointer shrink-0"
              style={{
                backgroundImage: data.profile_picture
                  ? `url(${data.profile_picture})`
                  : `url(https://ik.imagekit.io/priyanshu61103/profile-logo.png)`,
                backgroundSize: "cover",
              }}
            >
              <div className="hidden group-hover:inline-block">
                <Edit className="w-5 h-5 text-white drop-shadow" />
              </div>
            </label>
            <input
              type="file"
              id="profile-photo"
              className="hidden"
              onChange={(event) =>
                setEditData({
                  ...editData,
                  profile_picture: event.target.files[0],
                })
              }
            />
          </div>

          <div className="mt-4 sm:mt-5">
            <h1 className="font-semibold text-sm sm:text-base mb-2">Cover Photo</h1>
            <label
              htmlFor="cover-photo"
              className="group h-32 w-full max-w-xs sm:h-40 sm:max-w-sm rounded-xl flex justify-center bg-center transition-opacity items-center border-0 opacity-100 hover:opacity-70 cursor-pointer"
              style={{
                backgroundImage: data.cover_photo
                  ? `url(${data.cover_photo})`
                  : `url(https://ik.imagekit.io/priyanshu61103/sample_cover.jpg)`,
                backgroundSize: "cover",
              }}
            >
              <div className="hidden group-hover:inline-block">
                <Edit className="w-5 h-5 text-white drop-shadow" />
              </div>
            </label>
            <input
              type="file"
              id="cover-photo"
              className="hidden"
              onChange={(event) =>
                setEditData({ ...editData, cover_photo: event.target.files[0] })
              }
            />
          </div>

          <div className="mt-4 sm:mt-5 flex flex-col gap-1.5">
            <label className="font-semibold text-sm sm:text-base">Name</label>
            <input
              type="text"
              value={editData.full_name}
              className="h-10 sm:h-11 px-3 sm:px-4 w-full border-2 border-gray-300 text-sm sm:text-base font-semibold rounded-lg outline-none"
              onChange={(event) =>
                setEditData({ ...editData, full_name: event.target.value })
              }
            />
          </div>

          <div className="mt-4 sm:mt-5 flex flex-col gap-1.5">
            <label className="font-semibold text-sm sm:text-base">Username</label>
            <input
              type="text"
              value={editData.username}
              className="h-10 sm:h-11 px-3 sm:px-4 w-full border-2 border-gray-300 text-sm sm:text-base font-semibold rounded-lg outline-none"
              onChange={(event) =>
                setEditData({ ...editData, username: event.target.value })
              }
            />
          </div>

          <div className="mt-4 sm:mt-5 flex flex-col gap-1.5">
            <label className="font-semibold text-sm sm:text-base">Bio</label>
            <textarea
              type="text"
              rows="3"
              value={editData.bio}
              className="p-3 sm:p-4 w-full border-2 border-gray-300 text-sm sm:text-base font-semibold rounded-lg outline-none resize-none"
              onChange={(event) =>
                setEditData({ ...editData, bio: event.target.value })
              }
            ></textarea>
          </div>

          <div className="mt-4 sm:mt-5 flex flex-col gap-1.5">
            <label className="font-semibold text-sm sm:text-base">Location</label>
            <input
              type="text"
              value={editData.location}
              className="h-10 sm:h-11 px-3 sm:px-4 w-full border-2 border-gray-300 text-sm sm:text-base font-semibold rounded-lg outline-none"
              onChange={(event) =>
                setEditData({ ...editData, location: event.target.value })
              }
            />
          </div>

          <div className="flex justify-end gap-x-3 mt-5 mb-1">
            <button
              type="button"
              onClick={cancelHandler}
              className="h-10 px-4 flex justify-center items-center text-xs sm:text-sm font-medium border-2 border-gray-300 hover:bg-gray-100 rounded-lg cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={submitHandler}
              className="h-10 px-4 flex justify-center items-center text-xs sm:text-sm font-medium text-white bg-black hover:bg-neutral-800 rounded-lg cursor-pointer"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditProfile;