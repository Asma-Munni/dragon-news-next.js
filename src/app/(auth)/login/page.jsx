"use client"


import { authClient } from '@/lib/auth-client';
import Link from 'next/link';
import React, { useState } from 'react';
import { useForm, Watch } from 'react-hook-form';
import { FaEye, FaEyeSlash } from 'react-icons/fa';

const LoginPage = () => {

   {/*React hook form */}
   const 
   {register,
    handleSubmit,
     watch,
    formState: { errors }}=useForm()

    {/*hook for toggole show password */}
    const [isShowPassword, setIsShowPassword] = useState(false)


    const handleLoginFunc = async(data) =>{
      console.log(data, "data");

      const { data:res, error } = await authClient.signIn.email({
    email: data.email, // required
    password: data.password, // required
    rememberMe: true,
    callbackURL: "/",
});
   console.log(res,error);
    }
    console.log(watch("email" ), "watch");
    console.log(watch("password"), "watch");
    return (
        <div className='w-11/12 mx-auto min-h-[80vh] flex justify-center items-center bg-slate-100'>
            <div className='p-4 rounded-xl bg-white'>

           <h2 className='font-bold text-3xl text-center mb-6'>Login your account</h2>
           <form className='space-y-4' onSubmit={handleSubmit(handleLoginFunc)}>
            <fieldset className="fieldset">
  <legend className="fieldset-legend">Email</legend>
  <input type="email"
  {...register("email", { required: "email field required" })}
  className="input" 
  placeholder="Type here email" />
  {errors.email && <p className='text-red-500'>{errors.email.message}</p>}
  </fieldset>

   <fieldset className="fieldset relative">
  <legend className="fieldset-legend">Password</legend>
  <input
  
  type={isShowPassword ? "text" : "password"} 
  {...register("password", { required: "Password field required" }) }
  className="input" 
  placeholder="Type here password" />
  <span className='absolute top-4 right-2 cursor-pointer' onClick={() => setIsShowPassword(!isShowPassword)}>{isShowPassword ? <FaEye/> : <FaEyeSlash/>}</span>
  {errors.password && <p className='text-red-500'>{errors.password.message}</p>}
  </fieldset>
  <button className="btn w-full bg-gray-600 text-white">Login</button>
  <p className='mt-6'>Don't have an account? <Link href={"/register" } className='text-purple-500'>Register</Link></p>
  </form>
           

            </div>
           
        </div>
    );
};

export default LoginPage;