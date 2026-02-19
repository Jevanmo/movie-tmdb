import React, { useState } from 'react';
import { GoPlus, GoX } from "react-icons/go";

function Accordion({ items }) {
    const [activeIndex, setActiveIndex] = useState(null);

    const toggleAccordion = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <div className="w-full max-w-[815px] mx-auto mt-[2rem]">
            {items.map((item, index) => (
                <div key={index} className="mb-[10px]">
                    <button
                        onClick={() => toggleAccordion(index)}
                        className="w-full bg-[#303030] hover:bg-[#4e4e4e] p-[20px] lg:p-[25px] flex justify-between items-center cursor-pointer transition-all duration-200"
                    >
                        <span className="text-[1.2rem] lg:text-[1.5rem] text-white">
                            {item.title}
                        </span>
                        {activeIndex === index ? (
                            <GoX className="text-white text-[2rem]" />
                        ) : (
                            <GoPlus className="text-white text-[2rem]" />
                        )}
                    </button>
                    <div
                        className={`bg-[#303030] overflow-hidden transition-[max-height] duration-250 ease-in-out ${activeIndex === index ? "max-h-[1200px]" : "max-h-0"
                            }`}
                    >
                        <div className="p-[20px] lg:p-[25px] text-[1.2rem] lg:text-[1.5rem] text-white text-left whitespace-pre-wrap border-t border-black">
                            {item.content}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default Accordion;
