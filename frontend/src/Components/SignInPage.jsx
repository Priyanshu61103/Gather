import React from "react";
import Login from "./Login";

const SignInPage = () => {
  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-neutral-500 flex flex-col">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 pt-4 sm:pt-6">
        <img
          src="https://ik.imagekit.io/priyanshu61103/gather-logo-2.png"
          alt=""
          className="h-24 w-24 sm:h-32 sm:w-32 lg:h-40 lg:w-40 object-contain"
        />
      </div>

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 pb-12 pt-2 sm:pt-6 lg:pt-10 flex-1 flex flex-col lg:flex-row items-center lg:items-start justify-between gap-10 sm:gap-14 lg:gap-12">
        <div className="w-full lg:max-w-2xl flex flex-col items-start lg:mt-10">
          <div className="flex items-center gap-x-2.5 sm:gap-x-3">
            <img
              src="https://ik.imagekit.io/priyanshu61103/group_users.png?updatedAt=1779982721095"
              alt=""
              className="h-10 w-24 lg:h-12 lg:w-28 object-contain shrink-0"
            />
            <div>
              <div className="flex gap-x-1.5 sm:gap-x-2 mt-1">
                <img
                  src="https://ik.imagekit.io/priyanshu61103/star-icon.png"
                  alt=""
                  className="h-4 w-4 lg:h-5 lg:w-5"
                />
                <img
                  src="https://ik.imagekit.io/priyanshu61103/star-icon.png"
                  alt=""
                  className="h-4 w-4 lg:h-5 lg:w-5"
                />
                <img
                  src="https://ik.imagekit.io/priyanshu61103/star-icon.png"
                  alt=""
                  className="h-4 w-4 lg:h-5 lg:w-5"
                />
                <img
                  src="https://ik.imagekit.io/priyanshu61103/star-icon.png"
                  alt=""
                  className="h-4 w-4 lg:h-5 lg:w-5"
                />
                <img
                  src="https://ik.imagekit.io/priyanshu61103/star-icon.png"
                  alt=""
                  className="h-4 w-4 lg:h-5 lg:w-5"
                />
              </div>
              <h1 className="font-semibold text-white text-sm sm:text-base lg:text-lg">
                Let's Gather Together
              </h1>
            </div>
          </div>

          <div className="mt-6 sm:mt-8 lg:mt-10 w-full">
            <h1 className="w-full max-w-[650px] text-3xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-3">
              Connections crafted, community cultivated.
            </h1>
            <h2 className="w-full max-w-[500px] text-base sm:text-xl lg:text-2xl text-white">
              Connect with Global Community on Gather
            </h2>
          </div>
        </div>

        <div className="w-full lg:w-auto flex justify-center lg:justify-end shrink-0">
          <Login />
        </div>
      </div>
    </div>
  );
};

export default SignInPage;