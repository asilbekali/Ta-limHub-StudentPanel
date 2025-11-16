"use client";
import Link from 'next/link';
import React from 'react';

const page = () => {
  return (
    <div className="w-full h-screen flex text-white text-4xl bg-gradient from-blue-500 to-purple-600">
      {/* Chap div */}
      <div className="w-1/2 h-full flex flex-col justify-center items-center">
        <img
          className="w-[800px] rounded-3xl animate-fadeIn"
          src="/images/surat.svg"
          alt="Student learning"
        />
      </div>

      {/* O'ng div */}
      <div className="w-1/2 h-full flex justify-center items-center">
        <div className="w-[500px] p-8 flex flex-col justify-center items-center bg-white/20 backdrop-blur-lg border border-white/30 rounded-3xl gap-6 shadow-lg animate-slideInRight">
          <h1 className="text-black font-poppins text-3xl text-center font-semibold">
            Register Your Account
          </h1>

          {/* Switch buttons */}
          <div className="w-[359px] h-[59px] bg-[#75c9ca] gap-5 flex justify-center items-center rounded-4xl">
            <Link href={'/login'}>
              <button className="duration-200 text-white w-[146px] h-11 rounded-3xl bg-[#75c9ca] hover:bg-[#49BBBD] text-2xl font-semibold">
                Login
              </button>
            </Link>
            <button className="duration-200 text-white w-[146px] h-11 rounded-3xl bg-[#49BBBD] text-2xl font-semibold">
              Register
            </button>
          </div>

          <p className="text-gray-700 text-center">
            O‘quv panelingizga xavfsiz kirish uchun ro‘yxatdan o‘ting
          </p>

          {/* Full Name Input */}
          <div className="w-full relative">
            <input
              type="text"
              id="fullName"
              className="peer w-full h-12 border-2 border-b-blue-400 rounded-3xl px-4 pt-4 pb-2 text-black focus:outline-none focus:border-[#49BBBD] placeholder-transparent"
              placeholder="Full Name"
            />
            <label
              htmlFor="fullName"
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-base peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base peer-focus:-top-2 peer-focus:text-sm peer-focus:text-[#49BBBD] transition-all"
            >
              Full Name
            </label>
          </div>

          {/* Phone Input */}
          <div className="w-full relative">
            <input
              type="tel"
              id="phone"
              className="peer w-full h-12 border-2 border-b-blue-400 rounded-3xl px-4 pt-4 pb-2 text-black focus:outline-none focus:border-[#49BBBD] placeholder-transparent"
              placeholder="Phone"
            />
            <label
              htmlFor="phone"
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-base peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base peer-focus:-top-2 peer-focus:text-sm peer-focus:text-[#49BBBD] transition-all"
            >
              Phone
            </label>
          </div>

          {/* Password Input */}
          <div className="w-full relative">
            <input
              type="password"
              id="password"
              className="peer w-full h-12 border-2 border-b-blue-400 rounded-3xl px-4 pt-4 pb-2 text-black focus:outline-none focus:border-[#49BBBD] placeholder-transparent"
              placeholder="Password"
            />
            <label
              htmlFor="password"
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-base peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base peer-focus:-top-2 peer-focus:text-sm peer-focus:text-[#49BBBD] transition-all"
            >
              Password
            </label>
          </div>


          <button className="w-full h-12 rounded-3xl bg-[#49BBBD] text-white font-semibold text-lg hover:bg-[#38a4a6] transition duration-200">
            Register
          </button>
        </div>
      </div>

      {/* Tailwind Animations */}
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fadeIn {
          animation: fadeIn 1.2s ease-in-out forwards;
        }
        @keyframes slideInRight {
          from { transform: translateX(50px); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        .animate-slideInRight {
          animation: slideInRight 1s ease forwards;
        }
      `}</style>
    </div>
  );
};

export default page;
