import Link from 'next/link';
import React from 'react';

const page = () => {
    return (
        <div className="w-full h-screen flex text-white text-4xl">
            {/* Chap div */}
            <div className="w-1/2 h-full flex flex-col justify-center items-center">
                <img
                    className="w-[800px] rounded-3xl"
                    src="/images/girl.svg"
                    alt="No teacher image"
                />
            </div>

            {/* O'ng div */}
            <div className="w-1/2 h-full flex justify-center items-center">
                <div className="w-[554px] h-[711px] border-2 border-black flex flex-col justify-center items-center mt-20 ml-20 rounded-3xl gap-8">
                    {/* gap-8 bilan elementlar orasiga bo'shliq qo'shildi */}
                    <h1 className="text-black font-poppins text-4xl text-center">
                        Welcome to Learning..!
                    </h1>
                    <div className="w-[359px] h-[59px]  bg-[#75c9ca] gap-5 flex justify-center items-center rounded-4xl">
                        <button className='duration-200 text-white w-[146px] h-11 rounded-3xl bg-[#75c9ca] hover:bg-[#49BBBD] text-2xl font-semibold'>Login</button>
                        <Link href={'/register'}>
                            <button className="duration-200 text-white w-[146px] h-11 rounded-3xl bg-[#49BBBD] text-2xl font-semibold">
                                Register
                            </button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default page;
