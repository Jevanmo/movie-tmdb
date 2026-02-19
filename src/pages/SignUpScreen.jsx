import React, { useRef } from 'react';

function SignUpScreen({ onLogin }) {
    const emailRef = useRef(null);
    const passwordRef = useRef(null);

    const register = (e) => {
        e.preventDefault();
        // Simulate registration - just login for now
        if (emailRef.current.value) {
            onLogin(emailRef.current.value);
        } else {
            alert("Please enter an email address");
        }
    };

    const signIn = (e) => {
        e.preventDefault();
        if (emailRef.current.value) {
            onLogin(emailRef.current.value);
        } else {
            alert("Please enter an email address");
        }
    };

    return (
        <div className="max-w-[300px] p-[70px] mx-auto bg-black/85 text-white">
            <form className="grid flex-col">
                <h1 className="text-left mb-[25px] text-3xl font-bold">Sign In</h1>
                <input
                    ref={emailRef}
                    placeholder="Email"
                    type="email"
                    className="outline-none h-[40px] mb-[14px] rounded-[5px] border-none px-[15px] py-[5px] text-black bg-white"
                />
                <input
                    ref={passwordRef}
                    placeholder="Password"
                    type="password"
                    className="outline-none h-[40px] mb-[14px] rounded-[5px] border-none px-[15px] py-[5px] text-black bg-white"
                />
                <button
                    type="submit"
                    onClick={signIn}
                    className="px-[16px] py-[20px] text-[1rem] text-white rounded-[5px] bg-[#e50914] font-semibold border-none cursor-pointer mt-[20px]"
                >
                    Sign In
                </button>

                <h4 className="text-left mt-[30px]">
                    <span className="text-gray-500">New to Netflix? </span>
                    <span className="hover:cursor-pointer hover:underline text-white" onClick={register}>Sign up now.</span>
                </h4>
            </form>
        </div>
    );
}

export default SignUpScreen;
