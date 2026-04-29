"use client"
import Image from 'next/image';
import React from 'react';
import userAvator from '@/assets/user.png';
import NavLink from './NavLink';
import { authClient } from '@/lib/auth-client';

const Navbar = () => {
    const { data: session, isPending } = authClient.useSession()
    const user = session?.user;
    console.log(user, isPending, "user");
    return (
        <div className='w-11/12 mx-auto flex justify-between gap-4 mt-6'>
            <div></div>
            <ul className='flex justify-between items-center gap-2 text-gray-700'>
                <li><NavLink href={"/"}>Home</NavLink></li>
                <li><NavLink href={"/about-us"}>About</NavLink></li>
                <li><NavLink href={"/career"}>Career</NavLink></li>
            </ul>

         {isPending ? (<span className="loading loading-bars loading-sm"></span>): user ? (<div className='flex items-center gap-2'>
                <h2>Hello, {user?.name}</h2>
                <Image 
                src={user?.image || userAvator} 
                alt='User avatar' 
                width={30} 
                height={40}
                className='rounded-full' />
                  
              <button className='btn bg-purple-500 text-white'onClick={async()=>await authClient.signOut()}>Logout</button>  
            </div>) :(<NavLink href={"/login"}>
                    <button className='btn bg-purple-500 text-white'>
                        Login
                    </button>
                </NavLink>)}   
            
            
        </div>
    );
};

export default Navbar;