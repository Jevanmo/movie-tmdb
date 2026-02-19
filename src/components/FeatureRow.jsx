import React from 'react';

function FeatureRow({ title, description, image, video, direction = 'flex-row' }) {
    return (
        <div className="border-b-8 border-[#222] bg-black text-white py-[50px] px-[20px]">
            <div className={`flex flex-col ${direction} items-center justify-center max-w-[1100px] mx-auto lg:gap-[50px]`}>
                <div className="flex-1 text-center lg:text-left z-10">
                    <h1 className="text-[2rem] lg:text-[3.125rem] font-bold mb-[10px] leading-[1.1]">
                        {title}
                    </h1>
                    <h2 className="text-[1.125rem] lg:text-[1.625rem] font-normal mt-[1rem]">
                        {description}
                    </h2>
                </div>
                <div className="flex-1 relative">
                    <img className="relative z-10 w-full" src={image} alt="" />
                    {video && (
                        <div className="absolute top-[20%] left-[13%] w-[73%] h-[54%] z-0 overflow-hidden">
                            <video className="w-full h-full object-cover" autoPlay playsInline muted loop>
                                <source src={video} type="video/mp4" />
                            </video>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default FeatureRow;
