import React from 'react'
import { Input } from "@/components/ui/input"
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"
import { FaSearch } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { BsThreeDotsVertical } from "react-icons/bs";
import { LuSend } from "react-icons/lu";
import { MdOutlineEmojiEmotions } from "react-icons/md";
import { useState } from 'react';


const Inbox = () => {
  let [inboxinfo,setInboxinfo]=useState(false)
  const threedoticon=()=>{
    setInboxinfo(true)
  };
  const cenceln=()=>{
    setInboxinfo(false)
  };
  return (
    <div className="container">
      {/* leftside */}
      <div className='flex gap-[47px]'>
      <div className='leftside'>
        <div className='relative'>
      <Input type="text" placeholder="Search" className="w-[400px] ml-[75px] holder"/>
              <button className='absolute bottom-[9px] left-[90px]' type='button'><FaSearch /></button>
            </div>
<div className="flex flex-col gap-[50px] ml-[75px] ">
{/* grup */}
 <div className="w-[425px] h-[400px] bg-white shadowin mt-[15px] rounded-[20px] items-center">
      <div className='flex flex-col gap-4 items-center mt-3'>
      <h1 className='text-[25px] text-[600] font-sans'>
        Groups List
      </h1>
        <div className='bg-white w-[400px] h-[90px] flex justify-between items-center border border-black rounded-[5px]'>
<div className='flex gap-6   '>
  <Avatar className="w-[55px] h-[55px]">
        <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
        <AvatarFallback>CN</AvatarFallback>
      </Avatar>
      <div><h1 className=' text-[18px] font-semibold font-sans'>Friends Reunion</h1>
      <p className=' text-[14px] font-normal font-sans'>Hi Guys, Wassup!</p></div>
</div>
        <Button className="mr-2 text[20px] font-semibold font-sans bg-black text-white hover:bg-black hover:text-white" variant="outline">Join</Button>
      </div>
       <div className='bg-white w-[400px] h-[90px] flex justify-between items-center border  border-black rounded-[5px]'>
<div className='flex gap-6   '>
  <Avatar className="w-[55px] h-[55px]">
        <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
        <AvatarFallback>CN</AvatarFallback>
      </Avatar>
      <div><h1 className=' text-[18px] font-semibold font-sans'>Friends Reunion</h1>
      <p className=' text-[14px] font-normal font-sans'>Hi Guys, Wassup!</p></div>
</div>
        <Button className="mr-2 text[20px] font-semibold font-sans bg-black text-white hover:bg-black hover:text-white" variant="outline">Join</Button>
      </div>
       <div className='bg-white w-[400px] h-[90px] flex justify-between items-center border border-black rounded-[5px]'>
<div className='flex gap-6   '>
  <Avatar className="w-[55px] h-[55px]">
        <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
        <AvatarFallback>CN</AvatarFallback>
      </Avatar>
      <div><h1 className=' text-[18px] font-semibold font-sans'>Friends Reunion</h1>
      <p className=' text-[14px] font-normal font-sans'>Hi Guys, Wassup!</p></div>
</div>
        <Button className="mr-2 text[20px] font-semibold font-sans bg-black text-white hover:bg-black hover:text-white" variant="outline">Join</Button>
      </div>
      </div>
    </div>
{/* frinds */}
     <div className="w-[425px] h-[492px] bg-white shadowin -mt-[39px] rounded-[20px]">
          <div className='flex flex-col gap-4 items-center mt-3'>
          <h1 className='text-[25px] text-[600] font-sans'>
             Friends
          </h1>
             <div className='bg-white w-[400px] h-[90px] flex justify-between items-center  border border-black rounded-[5px]'>
    <div className='flex gap-6   '>
      <Avatar className="w-[55px] h-[55px]">
            <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
          <div><h1 className=' text-[18px] font-semibold font-sans'>Raghav </h1>
          <p className=' text-[14px] font-normal font-sans '>Dinner?</p></div>
    </div>
    <p className='text-[14px] font-normal font-sans mr-2'>Today, 8:00 AM</p>      </div>
    
    
           <div className='bg-white w-[400px] h-[90px] flex justify-between items-center  border border-black rounded-[5px]'>
    <div className='flex gap-6   '>
      <Avatar className="w-[55px] h-[55px]">
            <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
          <div><h1 className=' text-[18px] font-semibold font-sans'>Swathi </h1>
          <p className=' text-[14px] font-normal font-sans'>Hi Guys</p></div>
    </div>
    <p className='text-[14px] font-normal font-sans mr-2'>Today, 8:23pm</p>      </div>
    
    
           <div className='bg-white w-[400px] h-[90px] flex justify-between items-center  border border-black rounded-[5px]'>
    <div className='flex gap-6   '>
      <Avatar className="w-[55px] h-[55px]">
            <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
          <div><h1 className=' text-[18px] font-semibold font-sans'> Kiran</h1>
          <p className=' text-[14px] font-normal font-sans'> Wassup!</p></div>
    </div>
    <p className='text-[14px] font-normal font-sans mr-2'>Today, 8:06pm</p>      </div>
    
    
           <div className='bg-white w-[400px] h-[90px] flex justify-between items-center  border border-black rounded-[5px]'>
    <div className='flex gap-6   '>
      <Avatar className="w-[55px] h-[55px]">
            <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
          <div><h1 className=' text-[18px] font-semibold font-sans'> Tejeshwini C</h1>
          <p className=' text-[14px] font-normal font-sans'>I will call him today.</p></div>
    </div>
    <p className='text-[14px] font-normal font-sans mr-2' > Today, 8:56pm</p>      </div>
    
    
          </div>
        </div>
        {/* right  side */}
</div>
      </div>
        <div className='w-screen h-[950px] bg-white rightside rounded-[25px] shadowtow relative'>
  <div className='bg-white w-[100%]] h-[90px] flex justify-between items-center border shadowthree rounded-[5px]'>
<div className='flex gap-6   '>
  <Avatar className="w-[55px] h-[55px]">
        <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
        <AvatarFallback>CN</AvatarFallback>
      </Avatar>
      <div><h1 className=' text-[18px] font-semibold font-sans'> Swathi </h1>
      <p className=' text-[14px] font-normal font-sans'>  Online</p></div>
</div>
        <BsThreeDotsVertical onClick={threedoticon} className='text-2xl mr-4'/>
      </div>
        {
          inboxinfo&&
         <div className='flex justify-end  gap-2'> 
         <p className='px-3 py-3 borderthree bg-black text-white inline rounded-2xl '>block</p>
         <p className='px-3 py-3 borderthree bg-black text-white inline  rounded-2xl'>Unfrind</p>
         <p className='px-3 py-3 borderthree bg-black text-white inline  rounded-2xl' onClick={cenceln}>Cencel</p>
         </div>
        }
      {/* sms */}
      <div className=' ml-4 mt-9 '>
<p className='px-4 py-3 border border-black bg-red-300 inline-block rounded-[20px]'>Hello sir</p>
     </div>


      <div className=' mr-4 mt-9 flex justify-end'>
<p className='px-4 py-3 border border-black bg-black text-white inline-block rounded-[20px]'>Hello</p>
     </div>
      <div className=' ml-4 mt-9 '>
<p className='px-4 py-3 border border-black bg-red-300 inline-block rounded-[20px]'>Can i help you</p>
     </div>


      <div className=' mr-4 mt-9 flex justify-end'>
<p className='px-4 py-3 border border-black bg-black text-white inline-block rounded-[20px]'>Yes. i dont know your new thatting app</p>
     </div>
      <div className=' ml-4 mt-9 '>
<p className='px-4 py-3 border border-black bg-red-300 inline-block rounded-[20px]'>Oh sorry, this app not a usefully</p>
     </div>


      <div className=' mr-4 mt-9 flex justify-end'>
<p className='px-4 py-3 border border-black bg-black text-white inline-block rounded-[20px]'>Ok thanks for your information</p>
     </div>
      <div className=' ml-4 mt-9 '>
<p className='px-4 py-3 border border-black bg-red-300 inline-block rounded-[20px]'>Wellcome</p>
     </div>


      <div className=' mr-4 mt-9 flex justify-end'>
<p className='px-4 py-3 border border-black bg-black text-white inline-block rounded-[20px]'>thanks</p>
     </div>


      {/* input button */}
      <div className=' flex justify-center '>
        <div className='flex gap-4 absolute bottom-[35px]'>
        <Input type="type" placeholder="Aa"  className="w-[600px]"/>
        <button type="button">
          <MdOutlineEmojiEmotions className='text-[30px]' />
        </button>
         <Button variant="outline" className="bg-black hover:bg-blue-300">
          <LuSend className="text-white"/>
         </Button>

      </div>
      </div>
        </div>
      </div>
        


    </div>



  )
}

export default Inbox
