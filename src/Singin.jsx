import React, { useState } from 'react'
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import logo from './assets/logo.png'
import { FaEye,FaEyeSlash  } from "react-icons/fa";
import { Link ,useNavigate } from 'react-router-dom'
import { getAuth, createUserWithEmailAndPassword ,
  sendEmailVerification ,updateProfile ,
} from "firebase/auth";
import { ToastContainer, toast,Bounce } from 'react-toastify';




import { AlertCircleIcon, CheckCircle2Icon, PopcornIcon } from "lucide-react"
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert"

const Singin = () => {
  
  const Navigate=useNavigate("")
  let[showpassword,setShowpassword]=useState(false)
  let[name,setName]=useState("");
  let[email,setEmail]=useState("");
  let[password,setPassword]=useState("");
  let[nameerror,setNameerror]=useState("");
  let[emailerr,setEmailerror]=useState("");
  let[passworderr,setPassworderror]=useState("");
const auth =getAuth();

  const showandwide =() =>{
    setShowpassword(!showpassword)
   
  };
// name input
  function namein(e){
setName(e.target.value)
 setNameerror("")
  };
  // email input
const emailin=(e)=>{
  setEmail(e.target.value)
  setEmailerror("")
};

// password input
  const passwordin =(e)=>{
setPassword(e.target.value)
setPassworderror("")
  };
  // sing up btn
  const create=()=>{
    
    if(!name){
      setNameerror("Name is requerd")
     
    }
    if(!email){
      setEmailerror("Email is requerd")
    }else if(! /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(email)){
      setEmailerror(" Invalid Email ")
    }
    if(!password){
      setPassworderror("Password is requerd")
    }
    if(password&& name&& email){
      createUserWithEmailAndPassword(auth, email, password)
  .then((userCredential) => {
    sendEmailVerification(auth.currentUser)
    updateProfile(auth.currentUser, {
  displayName: name, photoURL: "https://example.com/jane-q-user/profile.jpg"
}).then(() => {
   const user = userCredential.user;
     console.log(user)
     toast.success('Acount create sucessfull!', {
position: "top-center",
autoClose: 4000,
hideProgressBar: false,
closeOnClick: false,
pauseOnHover: true,
draggable: true,
progress: undefined,
theme: "light",
transition: Bounce,
});
setTimeout(()=>{
Navigate("/login")
},5000)
     
}).catch((error) => {
  // An error occurred
  // ...
})
    
  .then(() => {

    
  })
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    setEmailerror(errorCode)
  });
    }
  };
  const namealart=()=>{
    setNameerror("")
  };
  const emailalert=()=>{
    setEmailerror("")
  };
  const passwordalert=()=>{
    setPassworderror("")
  };
  return (
    <div className="singinpage w-full h-screen bg-cover bg-center" style={{ backgroundImage: "url('/src/assets/singin.jpg')" }}>
        <div className='flex justify-center items-center h-screen'>
          <ToastContainer
position="top-left"
autoClose={4000}
hideProgressBar={false}
newestOnTop={false}
closeOnClick={false}
rtl={false}
pauseOnFocusLoss
draggable
pauseOnHover
theme="light"
transition={Bounce}
/>
<div>
    <img src={logo} alt="" className='w-[500px] h-[520px]  rounded-[20px] border-white border-[3px] hover:border-amber-300' />
</div>
     <Card className="w-[500px] max-w-[500px] bg-blur-[500px] bg-transparent  hover:border-amber-300 ">
      <CardHeader>
        <CardTitle className="text-center text-white text-[30px]">Sign Up to your account</CardTitle>
        
        <CardAction>
         
        </CardAction>
      </CardHeader>
      <CardContent>
        
        <form>
          <div className="flex flex-col gap-6 relative">
            <div className="grid gap-2">
              
               <Label htmlFor="name"  className='text-white mt-2 mb-2'>Name</Label>
              <Input onChange={namein}
               id="name" type="Name" 
               placeholder="Your name....."
               className='text-white'
              required  />
            {nameerror&&
              <Alert className="bg-red-500 text-white">
        <PopcornIcon onClick={namealart}/>
        <AlertTitle  >
          {nameerror}
        </AlertTitle>
      </Alert>
            }
              <Label htmlFor="email" className='text-white'>Email</Label>
              <Input onChange={emailin}
                id="email"
                type="email"
                placeholder="m@example.com"
                className='text-white'
                required
              />
              {emailerr&&
              <Alert className="bg-red-500 text-white">
        <PopcornIcon onClick={emailalert}/>
        <AlertTitle >
          {emailerr}
        </AlertTitle>
      </Alert>
            }
            </div>
            <div className="grid gap-2 relative">
              <div className="flex items-center">
                <Label htmlFor="password"  className='text-white'>Password</Label>
               
               

              </div>
              <Input onChange={passwordin}
              id="password" className='text-white' type={showpassword ? "text" : "password"} required   />
              {
                passworderr&&
                <Alert className="bg-red-500 text-white">
        <PopcornIcon onClick={passwordalert} />
        <AlertTitle >
          {passworderr}
        </AlertTitle>
      </Alert>
              }
              <div className='absolute left-[415px] top-[33px] text-white' onClick={showandwide}>
                {showpassword?(
                  <FaEye /> 
                ):(
                  
                  <FaEyeSlash />
                )
                }
              </div>
              
              
             
            </div>
          </div>
        </form>
      </CardContent>
      <CardFooter className="flex-col gap-2">
        <Button onClick={create}
         type="button" className="w-full bg-blue-500 mt-7 hover:bg-blue-500">
        Sing Up
        </Button>
     
<div className='text-right  flex items-center mt-3 gap-4'>
  <label
    htmlFor="login"
    className="font-sans text-[18px] text-white"
  >
    Already have an account?
  </label>
  
       <Link
                  to='/login'
                  className=" border px-4 py-2 bg-blue-500 hover:bg-blue-500 rounded-[7px]  border-white ml-auto inline-block text-sm underline-offset-4 hover:underline text-white"
                  
                >
                  log in
                </Link>
</div>
       
      </CardFooter>
    </Card>
        </div>
    </div>
  )
}

export default Singin
