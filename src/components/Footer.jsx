import React from 'react';

function Footer() {
    return (
        <div className="max-w-[1000px] mx-auto py-[70px] px-[45px] text-[#737373]">
            <p className="mb-[30px]">Questions? Call 000-800-919-1694</p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-[10px] text-[13px]">
                <ul className="space-y-3">
                    <li className="hover:underline cursor-pointer">FAQ</li>
                    <li className="hover:underline cursor-pointer">Investor Relations</li>
                    <li className="hover:underline cursor-pointer">Privacy</li>
                    <li className="hover:underline cursor-pointer">Speed Test</li>
                </ul>
                <ul className="space-y-3">
                    <li className="hover:underline cursor-pointer">Help Centre</li>
                    <li className="hover:underline cursor-pointer">Jobs</li>
                    <li className="hover:underline cursor-pointer">Cookie Preferences</li>
                    <li className="hover:underline cursor-pointer">Legal Notices</li>
                </ul>
                <ul className="space-y-3">
                    <li className="hover:underline cursor-pointer">Account</li>
                    <li className="hover:underline cursor-pointer">Ways to Watch</li>
                    <li className="hover:underline cursor-pointer">Corporate Information</li>
                    <li className="hover:underline cursor-pointer">Only on Netflix</li>
                </ul>
                <ul className="space-y-3">
                    <li className="hover:underline cursor-pointer">Media Centre</li>
                    <li className="hover:underline cursor-pointer">Terms of Use</li>
                    <li className="hover:underline cursor-pointer">Contact Us</li>
                </ul>
            </div>

            <div className="mt-[20px]">
                <select className="bg-black border border-[#737373] text-[#737373] py-[0.5rem] px-[1rem] rounded-[2px] outline-none">
                    <option>English</option>
                    <option>Hindi</option>
                </select>
            </div>

            <p className="mt-[20px] text-[13px]">Netflix India</p>
        </div>
    );
}

export default Footer;
