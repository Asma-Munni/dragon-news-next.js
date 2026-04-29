"use client"

import { authClient } from '@/lib/auth-client';
import Link from 'next/link';
import React, { useState } from 'react';
import { useForm, Watch } from 'react-hook-form';
import { FaEye, FaEyeSlash } from 'react-icons/fa';

const RegisterPage = () => {

   {/*React hook form */}
   const 
   {register,
    handleSubmit,
     watch,
    formState: { errors }}=useForm()

     {/*hook for toggole show password */}
        const [isShowPassword, setIsShowPassword] = useState(false)

    const handleRegisterFunc = async(data) =>{
      console.log(data, "data");
      const {email,name, photo, password} = data;
      console.log(name, photo);

      const {data:res, error} = await authClient.signUp.email({
    name: name, // required
    email: email, // required
    password: password, // required
    image: photo,
    callbackURL: "/",
});
   
   console.log(res, error);
   if(error){
    alert(error.message)
   };
   if(res){
        alert("Signup successfull")
    };
    };
    console.log(watch("email" ), "watch");
    console.log(watch("password"), "watch");
    return (
        <div className='w-11/12 mx-auto min-h-[80vh] flex justify-center items-center bg-slate-100'>
            <div className='p-4 rounded-xl bg-white'>

           <h2 className='font-bold text-3xl text-center mb-6'>Register your account</h2>
           <form className='space-y-4' onSubmit={handleSubmit(handleRegisterFunc)}>
            <fieldset className="fieldset">
  <legend className="fieldset-legend">Name</legend>
  <input type="name"
  {...register("name", { required: "name field required" })}
  className="input" 
  placeholder="Type here name" />
  {errors.name && <p className='text-red-500'>{errors.name.message}</p>}
  </fieldset>
            <fieldset className="fieldset">
  <legend className="fieldset-legend">Photo URL</legend>
  <input type="text"
  {...register("photo", { required: "Photo url field required" })}
  className="input" 
  placeholder="Type here Photo URL" />
  {errors.photo && <p className='text-red-500'>{errors.photo.message}</p>}
  </fieldset>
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
  {errors.password && <p className='text-red-500'>{errors.password.message}</p>}

   <span className='absolute top-4 right-8 cursor-pointer' onClick={() => setIsShowPassword(!isShowPassword)}>{isShowPassword ? <FaEye/> : <FaEyeSlash/>}</span>
  </fieldset>
  <button className="btn w-full bg-gray-600 text-white">Register</button>
  
  </form>
           

            </div>
           
        </div>
    );
};

export default RegisterPage;