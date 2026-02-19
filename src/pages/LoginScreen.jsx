import React, { useState } from 'react';
import SignUpScreen from './SignUpScreen';
import FeatureRow from '../components/FeatureRow';
import Accordion from '../components/Accordion';
import Footer from '../components/Footer';

function LoginScreen({ onLogin }) {
    const [signIn, setSignIn] = useState(false);

    const faqItems = [
        {
            title: "What is Netflix?",
            content: "Netflix is a streaming service that offers a wide variety of award-winning TV programmes, films, anime, documentaries and more – on thousands of internet-connected devices.\n\nYou can watch as much as you want, whenever you want, without a single advert – all for one low monthly price. There's always something new to discover, and new TV programmes and films are added every week!"
        },
        {
            title: "How much does Netflix cost?",
            content: "Watch Netflix on your smartphone, tablet, Smart TV, laptop, or streaming device, all for one fixed monthly fee. Plans range from ₹149 to ₹649 a month. No extra costs, no contracts."
        },
        {
            title: "Where can I watch?",
            content: "Watch anywhere, anytime. Sign in with your Netflix account to watch instantly on the web at netflix.com from your personal computer or on any internet-connected device that offers the Netflix app, including smart TVs, smartphones, tablets, streaming media players and game consoles.\n\nYou can also download your favourite programmes with the iOS, Android, or Windows 10 app. Use downloads to watch while you're on the go and without an internet connection. Take Netflix with you anywhere."
        },
        {
            title: "How do I cancel?",
            content: "Netflix is flexible. There are no annoying contracts and no commitments. You can easily cancel your account online in two clicks. There are no cancellation fees – start or stop your account anytime."
        },
        {
            title: "What can I watch on Netflix?",
            content: "Netflix has an extensive library of feature films, documentaries, TV programmes, anime, award-winning Netflix originals, and more. Watch as much as you want, anytime you want."
        },
        {
            title: "Is Netflix good for kids?",
            content: "The Netflix Kids experience is included in your membership to give parents control while kids enjoy family-friendly TV programmes and films in their own space.\n\nKids profiles come with PIN-protected parental controls that let you restrict the maturity rating of content kids can watch and block specific titles you don’t want kids to see."
        }
    ];

    return (
        <div className="relative bg-black min-h-screen">
            <div className={`relative ${signIn ? 'h-screen' : ''}`}>
                <div className={`
                    bg-[url('https://assets.nflxext.com/ffe/siteui/vlv3/f841d4c7-10e1-40af-bcae-07a3f8dc9085/06b80579-8759-42b3-92d9-17c58b8f0639/US-en-20221107-popsignuptwoweeks-perspective_alpha_website_medium.jpg')] 
                    bg-center bg-no-repeat bg-cover 
                    ${signIn ? 'h-full' : 'h-[700px] border-b-8 border-[#222]'}
                `}>
                    <div className="z-10 w-full h-full bg-black/40 bg-gradient-to-t from-black/80 via-black/00 to-black/80">
                        <div className="">
                            <img
                                className="fixed left-0 w-[150px] object-contain pl-[20px] z-50 pt-[20px]"
                                src="https://upload.wikimedia.org/wikipedia/commons/7/7a/Logonetflix.png"
                                alt=""
                            />
                            <button
                                onClick={() => setSignIn(true)}
                                className="fixed right-[20px] top-[20px] px-[20px] py-[10px] text-[1rem] text-white bg-[#e50914] border-none font-semibold cursor-pointer z-50 rounded-[3px]"
                            >
                                Sign In
                            </button>

                            {signIn ? (
                                <div className="absolute top-[100px] left-0 right-0 mx-auto w-fit z-20">
                                    <SignUpScreen onLogin={onLogin} />
                                </div>
                            ) : (
                                <div className="absolute top-[35%] mx-auto text-center w-full text-white p-[20px] z-10 left-0 right-0">
                                    <h1 className="text-[2rem] lg:text-[3.125rem] mb-[20px] font-bold max-w-[640px] mx-auto leading-[1.1]">
                                        Unlimited films, TV programmes and more.
                                    </h1>
                                    <h2 className="text-[1.125rem] lg:text-[1.625rem] font-normal mb-[30px]">
                                        Watch anywhere. Cancel at any time.
                                    </h2>
                                    <h3 className="text-[1.125rem] lg:text-[1.2rem] font-normal pb-[20px]">
                                        Ready to watch? Enter your email to create or restart your membership.
                                    </h3>

                                    <div className="flex flex-col md:flex-row justify-center items-center gap-[10px] max-w-[700px] mx-auto">
                                        <input
                                            type="email"
                                            placeholder="Email Address"
                                            className="p-[10px] outline-none h-[48px] md:h-[60px] w-full md:w-[60%] border border-[#8c8c8c] bg-black/60 text-white rounded-[2px]"
                                        />
                                        <button
                                            onClick={() => setSignIn(true)}
                                            className="px-[30px] h-[48px] md:h-[60px] text-[1.5rem] text-white bg-[#e50914] border-none font-semibold cursor-pointer rounded-[2px] flex items-center whitespace-nowrap"
                                        >
                                            Get Started &gt;
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {!signIn && (
                <>
                    <FeatureRow
                        title="Enjoy on your TV"
                        description="Watch on smart TVs, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray players and more."
                        image="https://assets.nflxext.com/ffe/siteui/acquisition/ourStory/fuji/desktop/tv.png"
                        video="https://assets.nflxext.com/ffe/siteui/acquisition/ourStory/fuji/desktop/video-tv-in-0819.m4v"
                    />

                    <FeatureRow
                        title="Download your shows to watch offline"
                        description="Save your favourites easily and always have something to watch."
                        image="https://assets.nflxext.com/ffe/siteui/acquisition/ourStory/fuji/desktop/mobile-0819.jpg"
                        direction="flex-row-reverse"
                    />

                    <FeatureRow
                        title="Watch everywhere"
                        description="Stream unlimited films and TV programmes on your phone, tablet, laptop, and TV."
                        image="https://assets.nflxext.com/ffe/siteui/acquisition/ourStory/fuji/desktop/device-pile-in.png"
                        video="https://assets.nflxext.com/ffe/siteui/acquisition/ourStory/fuji/desktop/video-devices-in.m4v"
                    />

                    <FeatureRow
                        title="Create profiles for kids"
                        description="Send children on adventures with their favourite characters in a space made just for them—free with your membership."
                        image="https://assets.nflxext.com/ffe/siteui/acquisition/ourStory/fuji/desktop/kids.png"
                        direction="flex-row-reverse"
                    />

                    <div className="border-b-8 border-[#222] bg-black text-white py-[50px] px-[20px] text-center">
                        <h1 className="text-[2rem] lg:text-[3.125rem] font-bold mb-[40px]">Frequently Asked Questions</h1>
                        <Accordion items={faqItems} />

                        <div className="mt-[45px] max-w-[700px] mx-auto">
                            <h3 className="text-[1.125rem] lg:text-[1.2rem] font-normal pb-[20px]">
                                Ready to watch? Enter your email to create or restart your membership.
                            </h3>
                            <div className="flex flex-col md:flex-row justify-center items-center gap-[10px]">
                                <input
                                    type="email"
                                    placeholder="Email Address"
                                    className="p-[10px] outline-none h-[48px] md:h-[60px] w-full md:w-[60%] border border-[#8c8c8c] bg-black/60 text-white rounded-[2px]"
                                />
                                <button
                                    onClick={() => setSignIn(true)}
                                    className="px-[30px] h-[48px] md:h-[60px] text-[1.5rem] text-white bg-[#e50914] border-none font-semibold cursor-pointer rounded-[2px] flex items-center whitespace-nowrap"
                                >
                                    Get Started &gt;
                                </button>
                            </div>
                        </div>
                    </div>

                    <Footer />
                </>
            )}
        </div>
    );
}

export default LoginScreen;
