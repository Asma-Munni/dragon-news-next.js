"use client";

import { authClient } from '@/lib/auth-client';
import React from 'react';
import { FaGithub, FaGoogle } from 'react-icons/fa';

const RightSidebar = () => {

    const handleGoogleSignin = async () => {
        const data = await authClient.signIn.social({
            provider: "google",
        });
        console.log(data, "Google Sign-in data");
    };

    const handleGithubSignin = async () => {
        const data = await authClient.signIn.social({
            provider: "github",
        });
        console.log(data, "Github Sign-in data");
    };

    return (
        <div>
            <h2 className='font-bold text-xl mb-4'>Login with</h2>
            <div className='flex flex-col gap-2'>
                <button className='btn border-blue-500 text-blue-500' onClick={handleGoogleSignin}>
                    <FaGoogle />
                    Login with Google
                </button>
                <button className='btn' onClick={handleGithubSignin}>
                    <FaGithub />
                    Login with Github
                </button>
            </div>

            {/* Find Us On */}
            <h2 className='font-bold text-xl mb-4 mt-6'>Find Us On</h2>
            <div className='flex flex-col gap-2'>
                <button className='btn'>
                    Facebook
                </button>
                <button className='btn'>
                    Twitter
                </button>
            </div>
        </div>
    );
};

export default RightSidebar;