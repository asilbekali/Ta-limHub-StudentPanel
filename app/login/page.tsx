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
                    <div className="w-[329px] h-[59px] bg-[#49BBBD] gap-2 flex justify-center items-center rounded-lg">
                        <button className="text-white text-2xl font-semibold">
                            Login
                        </button>
                        <button className='text-white text-2xl font-semibold'>Register</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default page;
