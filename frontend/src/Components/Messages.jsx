import React, { useEffect, useState } from "react";
import SignInPage from "./SignInPage";
import Sidebar from "./Sidebar";
import { Eye, MessageSquare } from "lucide-react";
import { Link, useNavigate } from "react-router";
import { useSelector } from "react-redux";
const Messages = () => {
  const userData = useSelector((state) => state.userData.value);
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

      if (!response) return;

      const data = await response.json();
      if (data.success) {
        return data.result;
      }
      alert("Error");
      return null;
    } catch (error) {
      alert(error.message);
      return null;
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      if (userData != [] && userData.payload && userData.payload != []) {
        const updatedData = userData.payload.filter(
          (data) => data.email == localStorage.getItem("email"),
        );

        let arr = updatedData[0].connections.map((itr) => {
          return getData(itr);
        });

        let arr2 = await Promise.all(arr);
        setConnectionArray(arr2);
      } else {
        navigate("/");
      }
    };

    fetchData();
  }, []);

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-gray-200">
      <div className="min-h-screen w-full flex flex-col lg:pl-64 py-4 sm:py-6 lg:py-10 px-3 sm:px-6 lg:px-10 xl:px-14 bg-gray-200">
        <Sidebar />
        <div className="w-full max-w-4xl mx-auto lg:ml-6 xl:mx-auto mt-16 lg:mt-0">
          <h1 className="text-black text-2xl sm:text-3xl lg:text-4xl font-bold">
            Messages
          </h1>
          <p className="text-gray-600 font-semibold text-xs sm:text-sm lg:text-base mt-1">
            Talk to your friends and family
          </p>
          <div className="w-full flex flex-col gap-3 sm:gap-4 mt-6 sm:mt-8">
            {connectionArray &&
              connectionArray.map((data) => (
                <div
                  className="w-full bg-white rounded-xl p-3 sm:p-4 lg:p-5 overflow-hidden"
                  key={data[0]._id}
                >
                  {console.log(data)}
                  <div className="w-full flex items-center justify-between gap-3 sm:gap-4">
                    <div className="flex items-start sm:items-center gap-x-2.5 sm:gap-x-4 min-w-0 flex-1">
                      <img
                        src={data[0].profile_picture}
                        alt=""
                        className="h-11 w-11 sm:h-14 sm:w-14 lg:h-20 lg:w-20 rounded-full object-cover shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <h1 className="font-bold text-sm sm:text-base lg:text-lg truncate">
                          {data[0].full_name}
                        </h1>
                        <p className="text-gray-600 text-xs sm:text-sm font-semibold truncate">
                          @{data[0].username}
                        </p>
                        <p className="text-gray-600 font-semibold text-xs sm:text-sm lg:text-base mt-0.5 line-clamp-2 break-words">
                          {data[0].bio}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 shrink-0">
                      <Link to={`/messages/${data[0].email}`}>
                        <button
                          type="button"
                          className="h-9 w-9 sm:h-11 sm:w-11 lg:h-12 lg:w-12 flex justify-center items-center bg-gray-200 hover:bg-gray-300 rounded-lg cursor-pointer shrink-0"
                        >
                          <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5" />
                        </button>
                      </Link>
                      <Link to={`/profile/${data[0].email}`}>
                        <button
                          type="button"
                          className="h-9 w-9 sm:h-11 sm:w-11 lg:h-12 lg:w-12 flex justify-center items-center bg-gray-200 hover:bg-gray-300 rounded-lg cursor-pointer shrink-0"
                        >
                          <Eye className="w-4 h-4 sm:w-5 sm:h-5" />
                        </button>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Messages;