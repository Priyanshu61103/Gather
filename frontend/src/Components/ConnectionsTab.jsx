import React from "react";
import { useState } from "react";
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router";
import { useEffect } from "react";
import moment from "moment";
import { toast } from "react-toastify";

const ConnectionsTab = () => {
  const userData = useSelector((state) => state.userData.value);
  const userProfileData = useSelector((state) => state.userProfileData.value);
  const [connectionArray, setConnectionArray] = useState([]);
  const navigate = useNavigate();
  const getData = async (email) => {
    try {
      const response = await fetch(`/api/profile`, {
        method: "POST",
        credentials: "include",
        body: JSON.stringify({ email }),
        headers: {
          "content-type": "application/json",
        },
      });

      if (!response.ok) return;

      const data = await response.json();
      if (data.success) {
        return data.result;
      }
      toast.error("Error");
      return null;
    } catch (error) {
      toast.error(error.message);
      return null;
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      console.log(userData);
      if (userData != [] && userData.payload && userData.payload != []) {
        let arr = userProfileData.payload[0].connections;
        arr = arr.slice(0,3);
        console.log(arr);
        let arr2 = arr.map((itr) => {
          return getData(itr);
        });
        let arr3 = await Promise.all(arr2);
        setConnectionArray(arr3);
      } else {
        navigate("/");
      }
    };

    fetchData();
  }, [userData]);

  return (
    <div className="w-full">
      {connectionArray && (
        <div className="w-full max-w-[320px] bg-white rounded-xl p-4 sm:p-5 overflow-hidden">
          <h1 className="font-bold text-sm sm:text-base text-black">Connections</h1>
          {connectionArray.map((data) => (
            <Link to={`/profile/${data[0].email}`} key={data[0]._id} className="block w-full">
              <div
                className="flex items-center justify-between my-3 sm:my-4 p-1.5 hover:bg-neutral-200 rounded-full min-w-0"
              >
                <div className="flex items-center gap-x-2.5 min-w-0 flex-1">
                  <div className="shrink-0">
                    {data && data[0].profile_picture && (
                      <img
                        src={data[0].profile_picture}
                        alt=""
                        className="h-10 w-10 sm:h-12 sm:w-12 rounded-full object-cover"
                      />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    {data && data[0].profile_picture && (
                      <h1 className="font-bold text-xs sm:text-sm text-black truncate">
                        {data[0].full_name}
                      </h1>
                    )}
                    <p className="w-full text-xs text-gray-600 truncate">
                      {data[0].bio}
                    </p>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default ConnectionsTab;