import React from 'react'
import { FaSearch } from "react-icons/fa";
import { Input } from "@/components/ui/input";
import { RiEdit2Fill } from "react-icons/ri";
import { SiThreema } from "react-icons/si";
import { GrGallery } from "react-icons/gr";
import { MdOutlineHelp } from "react-icons/md";
import { FaKey } from "react-icons/fa6";
import { MdDelete } from "react-icons/md";
import { SiWolframmathematica } from "react-icons/si";
import { TfiEmail } from "react-icons/tfi";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"
const Setting = () => {
  return (
    
     <div className='container'>
          <div className='flex flex-col gap-[19px]'> 
           <div className='relative '>
                 <Input type="text" placeholder="Search" className="w-[90%] ml-[75px] holder"/>
                         <button className='absolute bottom-[9px] left-[90px]' type='button'><FaSearch /></button>
                       </div>

                       <div className="flex gap-[30px]">
                        
                          <div className='w-[47%] h-[850px] bg-white ml-10'>
                            <h1 className='text-[20px] font-semibold font-sans mt-4 ml-8'>Profile Settings</h1>
                        <div className="items-center flex justify-center mt-4 ">
                            <div className='flex gap-6 bg-white w-[90%] shadowthree rounded-[5px] h-[110px] items-center '>
                              <Avatar className="w-[55px] h-[55px] ml-5">
                                    <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
                                    <AvatarFallback>CN</AvatarFallback>
                                  </Avatar>
                                  <div><h1 className=' text-[18px] font-semibold font-sans'>Friends Reunion</h1>
                                  <p className=' text-[14px] font-normal font-sans'>Hi Guys, Wassup!</p></div>
                            </div>
                       </div>
                       


                       <div className='ml-8'>
                        <div className='flex gap-5 items-center mt-9'>
                        <RiEdit2Fill />
                        <label htmlFor="Edit Name" className="text-[20px] font-regular font-sans"> Edit Profile Name.</label>
                       </div>

                       <div className='flex gap-5 items-center mt-5'>
                        <SiThreema />
                        <label htmlFor="Edit profile status" className="text-[20px] font-regular font-sans"> Edit Profile Status Info.</label>
                       </div>

                       <div className='flex gap-5 items-center mt-5'>
                        <GrGallery />
                        <label htmlFor="Edit photo" className="text-[20px] font-regular font-sans"> Edit Profile Photo.</label>
                       </div>

                       <div className='flex gap-5 items-center mt-5'>
                        <MdOutlineHelp />
                        <label htmlFor="Help" className="text-[20px] font-regular font-sans">   Help.</label>
                       </div>
                       </div>


                       <div className="mt-16 ">
                         <h1 className='text-[20px] font-semibold font-sans mt-12 ml-8 shadowthree inline px-3 py-3'>Account Settings </h1>
                       <div className="ml-9">
                        <div className='flex gap-5 items-center mt-5 '>
                        
                        <FaKey />
                        <label htmlFor="Help" className="text-[20px] font-regular font-sans">   Change Password.</label>
                       </div>

                       <div className='flex gap-5 items-center mt-5'>
                      <SiWolframmathematica />
                        <label htmlFor="Help" className="text-[20px] font-regular font-sans">   Theme.</label>
                       </div>

                       <div className='flex gap-5 items-center mt-5'>
                        <MdDelete />
                        <label htmlFor="Help" className="text-[20px] font-regular font-sans">   Delete Account..</label>
                       </div>

                       </div>
                       </div>
                        </div>
                       
                       <div className='w-[47%] h-[850px] bg-white'>
                          <h1  className='mt-4 text-[24px] font-bold text-center'>🔔 বিশেষ ঘোষণা ও গুরুত্বপূর্ণ বার্তা</h1>
                        <div className='w-[90%] mt-5    '>
                          <h1  className='mt-4 text-[24px] font-bold'>১. অনুশীলন ও উন্নতির সুযোগ</h1>
                          <p className='text-[15px] mt-3 font-semibold font-sans'> #  এই মেসেঞ্জারটি শুধুমাত্র অনুশীলনের (practice) উদ্দেশ্যে তৈরি করা হয়েছে।</p>
                          <p  className='text-[15px] mt-3 font-semibold font-sans'> # যদি কোনো বিষয়ে ভুল বা ত্রুটি থাকে, তার জন্য আমরা আন্তরিকভাবে দুঃখিত।</p>
                          <p  className='text-[15px] mt-3 font-semibold font-sans'># আপনার মূল্যবান মতামত আমাদের সাথে আদান-প্রদান করুন। আপনার সহযোগিতা আমাদের ভবিষ্যতে আরও ভালো করতে সাহায্য করবে।</p>
                          
                        </div>

                        <div className='w-[90%] mt-5    '>
                          <h1  className='mt-4 text-[24px] font-bold'>২. যোগাযোগের জন্য</h1>
                          <p  className='text-[15px] mt-3 font-semibold font-sans '># আপনার মতামত জানাতে বা অন্য কোনো প্রয়োজনে আমাদের ইমেল করুন:</p>
                          <div className='flex gap-5 items-center mt-5'>
                            <TfiEmail />
                          <p  className='text-[15px]  font-semibold font-sans'>protikdas23.bd@gmail.com</p>
                          </div>
                        </div>


                        <div className='w-[90%] mt-5    '>
                          <h1  className='mt-4 text-[24px] font-bold'>৩. গোপনীয়তা সতর্কতা</h1>
                          <p  className='text-[15px] mt-3 font-semibold font-sans'># এটি একটি ব্যক্তিগত ওয়েবসাইট (Personal Website)।</p>
                          <p className='text-[15px] mt-3 font-semibold font-sans'># দয়া করে কোনো প্রকার প্রাইভেট লিংক বা বার্তা আদান-প্রদান থেকে বিরত থাকুন।</p>
                        </div>

                        <div className='w-[90%] mt-5 text-center   '>
                          <h1  className='mt-4 text-[20px] font-bold' >ES MARN 2401</h1>
                          <h1  className='mt-1 text-[20px] font-bold' >  (Student)</h1>
                          <p className='text-[15px] mt-3 font-bold font-sans'>প্রতীক দাস</p>
                         
                        </div>

                       </div>

                       </div>

         </div>
    </div>
  )
}

export default Setting
