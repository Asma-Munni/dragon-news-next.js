import React from 'react';
//import { FaGoogle } from "react-icons/fa6";
//import { FaGithub } from "react-icons/fa6";


const RightSidebar = () => {
    return (
        <div>
           <h2 className='font-bold text-xl mb-4'>Login with</h2> 
           <div className='flex flex-col gap-2'> 
            <button className='btn border-blue-500 text-blue-500'>
            
            Login with google</button>
           <button className='btn'>
            
            Login with github</button></div>
             {/*FIND US ON*/}
            <h2 className='font-bold text-xl mb-4 mt-6'>Find Us On</h2> 
           <div className='flex flex-col gap-2'> 
            <button className='btn '>
            
            Facebook</button>
           <button className='btn'>
            
            Twitter</button>
             <button className='btn'>
            
            Twitter</button>
            </div>
           

            </div>
          
       
    );
};

export default RightSidebar;