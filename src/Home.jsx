import React from 'react'
import { Input } from "@/components/ui/input"
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"
import { ArrowUpIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { FaSearch } from "react-icons/fa";


const Home = () => {
  return (
    <div className="container">
       <div className='relative'>
 <Input type="text" placeholder="Search" className="w-[400px] ml-[75px] holder"/>
         <button className='absolute bottom-[9px] left-[90px]' type='button'><FaSearch /></button>
       </div>
     <div className="flex flex-col gap-[30px]">
      <div className=" flex gap-[30px] justify-center  ">
       
{/* Gruplist */}
      <div className="w-[425px] h-[425px] bg-blue-300 shadowin mt-[30px] rounded-[20px] items-center">
      <div className='flex flex-col gap-4 items-center mt-6'>
      <h1 className='text-[25px] text-[600] font-sans'>
        Groups List
      </h1>
        <div className='bg-white w-[400px] h-[90px] flex justify-between items-center shadowtow rounded-[5px]'>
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
       <div className='bg-white w-[400px] h-[90px] flex justify-between items-center shadowtow rounded-[5px]'>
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
       <div className='bg-white w-[400px] h-[90px] flex justify-between items-center shadowtow rounded-[5px]'>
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
    {/* Blocked Users */}
      <div className="w-[425px] h-[492px]  bg-blue-300 shadowin -mt-[39px] rounded-[20px]">
      <div className='flex flex-col gap-4 items-center mt-3'>
      <h1 className='text-[25px] text-[600] font-sans'>
       Blocked Users
      </h1>
        <div className='bg-white w-[400px] h-[90px] flex justify-between items-center shadowtow rounded-[5px]'>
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


       <div className='bg-white w-[400px] h-[90px] flex justify-between items-center shadowtow rounded-[5px]'>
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


       <div className='bg-white w-[400px] h-[90px] flex justify-between items-center shadowtow rounded-[5px]'>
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


       <div className='bg-white w-[400px] h-[90px] flex justify-between items-center  shadowtow rounded-[5px]'>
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
    {/* Friends */}
     <div className="w-[425px] h-[492px]  bg-blue-300 shadowin -mt-[39px] rounded-[20px]">
      <div className='flex flex-col gap-4 items-center mt-3'>
      <h1 className='text-[25px] text-[600] font-sans'>
         Friends
      </h1>
         <div className='bg-white w-[400px] h-[90px] flex justify-between items-center  shadowtow rounded-[5px]'>
<div className='flex gap-6   '>
  <Avatar className="w-[55px] h-[55px]">
        <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
        <AvatarFallback>CN</AvatarFallback>
      </Avatar>
      <div><h1 className=' text-[18px] font-semibold font-sans'>Raghav </h1>
      <p className=' text-[14px] font-normal font-sans '>Dinner?</p></div>
</div>
<p className='text-[14px] font-normal font-sans mr-2'>Today, 8:00 AM</p>      </div>


       <div className='bg-white w-[400px] h-[90px] flex justify-between items-center  shadowtow rounded-[5px]'>
<div className='flex gap-6   '>
  <Avatar className="w-[55px] h-[55px]">
        <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
        <AvatarFallback>CN</AvatarFallback>
      </Avatar>
      <div><h1 className=' text-[18px] font-semibold font-sans'>Swathi </h1>
      <p className=' text-[14px] font-normal font-sans'>Hi Guys</p></div>
</div>
<p className='text-[14px] font-normal font-sans mr-2'>Today, 8:23pm</p>      </div>


       <div className='bg-white w-[400px] h-[90px] flex justify-between items-center  shadowtow rounded-[5px]'>
<div className='flex gap-6   '>
  <Avatar className="w-[55px] h-[55px]">
        <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
        <AvatarFallback>CN</AvatarFallback>
      </Avatar>
      <div><h1 className=' text-[18px] font-semibold font-sans'> Kiran</h1>
      <p className=' text-[14px] font-normal font-sans'> Wassup!</p></div>
</div>
<p className='text-[14px] font-normal font-sans mr-2'>Today, 8:06pm</p>      </div>


       <div className='bg-white w-[400px] h-[90px] flex justify-between items-center shadowtow rounded-[5px]'>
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
    
    </div>

     
     
     <div className='flex gap-[30px] justify-center mt-[29px] '>
      {/* User List */}
      <div className="w-[425px] h-[492px]  bg-blue-300 shadowin -mt-[39px] rounded-[20px]">
      <div className='flex flex-col gap-4 items-center mt-3'>
      <h1 className='text-[25px] text-[600] font-sans'>
       User List
      </h1>
         <div className='bg-white w-[400px] h-[90px] flex justify-between items-center  shadowtow rounded-[5px]'>
<div className='flex gap-6   '>
  <Avatar className="w-[55px] h-[55px]">
        <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
        <AvatarFallback>CN</AvatarFallback>
      </Avatar>
      <div><h1 className=' text-[18px] font-semibold font-sans'>Friends Reunion</h1>
      <p className=' text-[14px] font-normal font-sans'>Hi Guys, Wassup!</p></div>
</div>
        <Button className="mr-2 text[20px] font-semibold font-sans bg-black text-white hover:bg-black hover:text-white" variant="outline">Add</Button>
      </div>


       <div className='bg-white w-[400px] h-[90px] flex justify-between items-center  shadowtow rounded-[5px]'>
<div className='flex gap-6   '>
  <Avatar className="w-[55px] h-[55px]">
        <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
        <AvatarFallback>CN</AvatarFallback>
      </Avatar>
      <div><h1 className=' text-[18px] font-semibold font-sans'>Friends Reunion</h1>
      <p className=' text-[14px] font-normal font-sans'>Hi Guys, Wassup!</p></div>
</div>
        <Button className="mr-2 text[20px] font-semibold font-sans bg-black text-white hover:bg-black hover:text-white" variant="outline">Add</Button>
      </div>


       <div className='bg-white w-[400px] h-[90px] flex justify-between items-center  shadowtow rounded-[5px]'>
<div className='flex gap-6   '>
  <Avatar className="w-[55px] h-[55px]">
        <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
        <AvatarFallback>CN</AvatarFallback>
      </Avatar>
      <div><h1 className=' text-[18px] font-semibold font-sans'>Friends Reunion</h1>
      <p className=' text-[14px] font-normal font-sans'>Hi Guys, Wassup!</p></div>
</div>
        <Button className="mr-2 text[20px] font-semibold font-sans bg-black text-white hover:bg-black hover:text-white" variant="outline">Add</Button>
      </div>


       <div className='bg-white w-[400px] h-[90px] flex justify-between items-center  shadowtow rounded-[5px]'>
<div className='flex gap-6   '>
  <Avatar className="w-[55px] h-[55px]">
        <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
        <AvatarFallback>CN</AvatarFallback>
      </Avatar>
      <div><h1 className=' text-[18px] font-semibold font-sans'>Friends Reunion</h1>
      <p className=' text-[14px] font-normal font-sans'>Hi Guys, Wassup!</p></div>
</div>
        <Button className="mr-2 text[20px] font-semibold font-sans bg-black text-white hover:bg-black hover:text-white" variant="outline">Add</Button>
      </div>

      </div>
    </div>
    {/* Friend  Request */}
     <div className="w-[425px] h-[492px]  bg-blue-300 -mt-[39px] rounded-[20px] shadowin">
      <div className='flex flex-col gap-4 items-center mt-3'>
      <h1 className='text-[25px] text-[600] font-sans'>
       Friend  Request
      </h1>
         <div className='bg-white w-[400px] h-[90px] flex justify-between items-center  shadowtow rounded-[5px]'>
<div className='flex gap-6   '>
  <Avatar className="w-[55px] h-[55px]">
        <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
        <AvatarFallback>CN</AvatarFallback>
      </Avatar>
      <div><h1 className=' text-[18px] font-semibold font-sans'>Friends Reunion</h1>
      <p className=' text-[14px] font-normal font-sans'>Hi Guys, Wassup!</p></div>
</div>
        <Button className="mr-2 text[20px] font-semibold font-sans bg-black text-white hover:bg-black hover:text-white" variant="outline">Accept</Button>
      </div>


       <div className='bg-white w-[400px] h-[90px] flex justify-between items-center  shadowtow rounded-[5px]'>
<div className='flex gap-6   '>
  <Avatar className="w-[55px] h-[55px]">
        <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
        <AvatarFallback>CN</AvatarFallback>
      </Avatar>
      <div><h1 className=' text-[18px] font-semibold font-sans'>Friends Reunion</h1>
      <p className=' text-[14px] font-normal font-sans'>Hi Guys, Wassup!</p></div>
</div>
        <Button className="mr-2 text[20px] font-semibold font-sans bg-black text-white hover:bg-black hover:text-white" variant="outline">Accept</Button>
      </div>


       <div className='bg-white w-[400px] h-[90px] flex justify-between items-center shadowtow rounded-[5px]'>
<div className='flex gap-6   '>
  <Avatar className="w-[55px] h-[55px]">
        <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
        <AvatarFallback>CN</AvatarFallback>
      </Avatar>
      <div><h1 className=' text-[18px] font-semibold font-sans'>Friends Reunion</h1>
      <p className=' text-[14px] font-normal font-sans'>Hi Guys, Wassup!</p></div>
</div>
        <Button className="mr-2 text[20px] font-semibold font-sans bg-black text-white hover:bg-black hover:text-white" variant="outline">Accept</Button>
      </div>

       <div className='bg-white w-[400px] h-[90px] flex justify-between items-center  shadowtowrounded-[5px]'>
<div className='flex gap-6   '>
  <Avatar className="w-[55px] h-[55px]">
        <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
        <AvatarFallback>CN</AvatarFallback>
      </Avatar>
      <div><h1 className=' text-[18px] font-semibold font-sans'>Friends Reunion</h1>
      <p className=' text-[14px] font-normal font-sans'>Hi Guys, Wassup!</p></div>
</div>
        <Button className="mr-2 text[20px] font-semibold font-sans bg-black text-white hover:bg-black hover:text-white" variant="outline">Accept</Button>
      </div>


      </div>
    </div>
    {/* My Groups */}
     <div className="w-[425px] h-[492px]  bg-blue-300 -mt-[39px] rounded-[20px] shadowin">
      <div className='flex flex-col gap-4 items-center mt-3'>
      <h1 className='text-[25px] text-[600] font-sans'>
       My Groups
      </h1>
        <div className='bg-white w-[400px] h-[90px] flex justify-between items-center  shadowtow rounded-[5px]'>
<div className='flex gap-6   '>
  <Avatar className="w-[55px] h-[55px]">
        <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
        <AvatarFallback>CN</AvatarFallback>
      </Avatar>
      <div><h1 className=' text-[18px] font-semibold font-sans'>Friends Reunion</h1>
      <p className=' text-[14px] font-normal font-sans'>Hi Guys, Wassup!</p></div>
</div>
<p className='text-[14px] font-normal font-sans mr-2' > Today, 8:56pm</p>       </div>


       <div className='bg-white w-[400px] h-[90px] flex justify-between items-center  shadowtow  rounded-[5px]'>
<div className='flex gap-6   '>
  <Avatar className="w-[55px] h-[55px]">
        <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
        <AvatarFallback>CN</AvatarFallback>
      </Avatar>
      <div><h1 className=' text-[18px] font-semibold font-sans'>Friends Reunion</h1>
      <p className=' text-[14px] font-normal font-sans'>Hi Guys, Wassup!</p></div>
</div>
<p className='text-[14px] font-normal font-sans mr-2' > Today, 8:56pm</p>       </div>

       <div className='bg-white w-[400px] h-[90px] flex justify-between items-center  shadowtow rounded-[5px]'>
<div className='flex gap-6   '>
  <Avatar className="w-[55px] h-[55px]">
        <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
        <AvatarFallback>CN</AvatarFallback>
      </Avatar>
      <div><h1 className=' text-[18px] font-semibold font-sans'>Friends Reunion</h1>
      <p className=' text-[14px] font-normal font-sans'>Hi Guys, Wassup!</p></div>
</div>
<p className='text-[14px] font-normal font-sans mr-2' > Today, 8:56pm</p>       </div>


      <div className='bg-white w-[400px] h-[90px] flex justify-between items-center  shadowtow rounded-[5px]'>
<div className='flex gap-6   '>
  <Avatar className="w-[55px] h-[55px]">
        <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
        <AvatarFallback>CN</AvatarFallback>
      </Avatar>
      <div><h1 className=' text-[18px] font-semibold font-sans'>Friends Reunion</h1>
      <p className=' text-[14px] font-normal font-sans'>Hi Guys, Wassup!</p></div>
</div>
<p className='text-[14px] font-normal font-sans mr-2' > Today, 8:56pm</p>       </div>


      </div>
    </div>
     </div>
     </div>
     </div>
   
  )
}

export default Home
