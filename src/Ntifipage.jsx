import React from 'react'
import { FaSearch } from "react-icons/fa";
import { Input } from "@/components/ui/input";
import { AlertCircleIcon, CheckCircle2Icon, PopcornIcon } from "lucide-react"
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert"
import { IoNotifications } from "react-icons/io5";


const Ntifipage = () => {
  return (
   <div className='container'>
     <div> 
      <div className='relative'>
            <Input type="text" placeholder="Search" className="w-[90%] ml-[75px] holder"/>
                    <button className='absolute bottom-[9px] left-[90px]' type='button'><FaSearch /></button>
                  </div>
    </div>
   <div className='flex flex-col gap-[19px] mt-5'>
     <div>
       <Alert className="flex items-center">
        <IoNotifications />
        <div>
        <AlertTitle>Success! Your changes have been saved Lorem ipsum dolor sit amet, consectetur adipisicing elit. Reprehenderit, officia!</AlertTitle>
        <AlertDescription>
          This is an alert with icon, title and description.
        </AlertDescription>

        </div>
      </Alert>
    </div>

<div>
       <Alert className="flex items-center">
        <IoNotifications />
        <div>
        <AlertTitle>Success! Your changes have been saved Lorem ipsum dolor sit amet, consectetur adipisicing elit. Reprehenderit, officia!</AlertTitle>
        <AlertDescription>
          This is an alert with icon, title and description.
        </AlertDescription>

        </div>
      </Alert>
    </div>


    <div>
       <Alert className="flex items-center">
        <IoNotifications />
        <div>
        <AlertTitle>Success! Your changes have been saved Lorem ipsum dolor sit amet, consectetur adipisicing elit. Reprehenderit, officia!</AlertTitle>
        <AlertDescription>
          This is an alert with icon, title and description.
        </AlertDescription>

        </div>
      </Alert>
    </div>

<div>
       <Alert className="flex items-center">
        <IoNotifications />
        <div>
        <AlertTitle>Success! Your changes have been saved Lorem ipsum dolor sit amet, consectetur adipisicing elit. Reprehenderit, officia!</AlertTitle>
        <AlertDescription>
          This is an alert with icon, title and description.
        </AlertDescription>

        </div>
      </Alert>
    </div>

    <div>
       <Alert className="flex items-center">
        <IoNotifications />
        <div>
        <AlertTitle>Success! Your changes have been saved Lorem ipsum dolor sit amet, consectetur adipisicing elit. Reprehenderit, officia!</AlertTitle>
        <AlertDescription>
          This is an alert with icon, title and description.
        </AlertDescription>

        </div>
      </Alert>
    </div>

   <div>
       <Alert className="flex items-center">
        <IoNotifications />
        <div>
        <AlertTitle>Success! Your changes have been saved Lorem ipsum dolor sit amet, consectetur adipisicing elit. Reprehenderit, officia!</AlertTitle>
        <AlertDescription>
          This is an alert with icon, title and description.
        </AlertDescription>

        </div>
      </Alert>
    </div>


    <div>
       <Alert className="flex items-center">
        <IoNotifications />
        <div>
        <AlertTitle>Success! Your changes have been saved Lorem ipsum dolor sit amet, consectetur adipisicing elit. Reprehenderit, officia!</AlertTitle>
        <AlertDescription>
          This is an alert with icon, title and description.
        </AlertDescription>

        </div>
      </Alert>
    </div>


    <div>
       <Alert className="flex items-center">
        <IoNotifications />
        <div>
        <AlertTitle>Success! Your changes have been saved Lorem ipsum dolor sit amet, consectetur adipisicing elit. Reprehenderit, officia!</AlertTitle>
        <AlertDescription>
          This is an alert with icon, title and description.
        </AlertDescription>

        </div>
      </Alert>
    </div>


    <div>
       <Alert className="flex items-center">
        <IoNotifications />
        <div>
        <AlertTitle>Success! Your changes have been saved Lorem ipsum dolor sit amet, consectetur adipisicing elit. Reprehenderit, officia!</AlertTitle>
        <AlertDescription>
          This is an alert with icon, title and description.
        </AlertDescription>

        </div>
      </Alert>
    </div>


    <div>
       <Alert className="flex items-center">
        <IoNotifications />
        <div>
        <AlertTitle>Success! Your changes have been saved Lorem ipsum dolor sit amet, consectetur adipisicing elit. Reprehenderit, officia!</AlertTitle>
        <AlertDescription>
          This is an alert with icon, title and description.
        </AlertDescription>

        </div>
      </Alert>
    </div>






   </div>
   </div>
  )
}

export default Ntifipage
