
import { Button } from "@/components/ui/button"


import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
// import { Badge } from "@/components/ui/badge"
import { FaEye,FaEyeSlash  } from "react-icons/fa";
import { AlertCircleIcon, CheckCircle2Icon, PopcornIcon } from "lucide-react"
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert"
import { getAuth, signInWithEmailAndPassword ,
   signInWithPopup, GoogleAuthProvider
} from "firebase/auth";
const provider = new GoogleAuthProvider();


import { useState } from "react"
import { PiGithubLogoThin } from "react-icons/pi";
import loginimg from './assets/login.jpg';
import { Link, Navigate } from "react-router";
import { FcGoogle } from "react-icons/fc"; 
import { ToastContainer, toast,Bounce } from 'react-toastify';
import { useNavigate } from "react-router";





function App() {
  let Navigate=useNavigate();
  let[showandhide,setShowandhide]=useState(false);
  let[emailtask,setemailtask]=useState("");
  let[passtask,setpasstask]=useState("");
  let[emailerr,setEmailerr]=useState("");
  let[passworderr,setpassworderr]=useState("");
  const auth = getAuth();

const showandwide=()=>{
  setShowandhide(!showandhide)
}

  function emaili(e){
setemailtask(e.target.value)
setEmailerr("")
  };
  function passi(e){
    setpasstask(e.target.value)
    setpassworderr("")

  };
function loginbtn(){
  if(!emailtask){
    setEmailerr("Email is requerd")
  }
  if(!passtask){
    setpassworderr("Password is requerd")
  }
  if(emailtask && passtask){
    signInWithEmailAndPassword(auth, emailtask, passtask)
  .then((userCredential) => {
    // Signed in 
    const user = userCredential.user;
    console.log(user)
   toast.success('Log in sucessfuly', {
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
Navigate("/Home")
},5000)
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    if(errorCode.includes("auth/invalid-credential")){
     toast.error('Incorrect password or email', {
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
    }
    console.log(errorCode)
  });
  }
};
function forget(){
  console.log("forget your password")
};
function googlesinin(){
  signInWithPopup(auth, provider)
  .then((result) => {
    // This gives you a Google Access Token. You can use it to access the Google API.
    const credential = GoogleAuthProvider.credentialFromResult(result);
    const token = credential.accessToken;
    // The signed-in user info.
    const user = result.user;
    
    console.log(user)
    toast.success('Log in sucessfuly', {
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
Navigate("/Home")
},5000)
  }).catch((error) => {
    // Handle Errors here.
    const errorCode = error.code;
    const errorMessage = error.message;
    console.log(errorCode)
    // ...
         toast.error('Network problem plise try late', {
position: "top-center",
autoClose: 4000,
hideProgressBar: false,
closeOnClick: false,
pauseOnHover: true,
draggable: true,
progress: undefined,
theme: "light",
transition: Bounce,
         })
  });
};
const emailalertdelete  =()=>{
  setEmailerr("")
}

const passwordealertdelete=()=>{
  setpassworderr("")
};
const loginsinup=()=>{
Navigate("/singin")
console.log("click")
}
  return (
    <div className="protik bg-img w-full h-screen bg-cover bg-center" style={{ backgroundImage: `url(${loginimg})`}}>
     <ToastContainer
position="top-center"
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
      
<div className="flex justify-center items-center ">
       <div className="flex justify-center items-center h-screen "> 
        
         <Card className="w-[500px] max-w-[500px] h-[500px] justify-center bg-white/30 backdrop-blur-none relative shadow-regal-blue ">
      <CardHeader>
        <CardTitle className="text-white font-sans text-[25px] mb-3">Login to your account</CardTitle>
        <CardDescription  className="text-white font-sans text-[14px] ">
          Enter your email below to login to your account
        </CardDescription>
        <CardAction className="text-white font-sans text-[14px]">
        
          
           <Link to='/singup' 
           onClick={loginsinup}
           
           className="text-white brder border-blue-500 bg-black px-4 py-2 flex m-auto items-center rounded-lg gap-2">
            Sing Up 
            <PiGithubLogoThin className="mr-2" />
           </Link>
          

        </CardAction>
      </CardHeader>
      <CardContent>
        <form>
          <div className="flex flex-col gap-6">
            <div className="grid gap-2">
              <Label htmlFor="email" className="text-white font-sans text-[14px]">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder=" m@example.com"  className="text-white"
                required
                onChange={emaili}
              />
              {
                emailerr&&
                <>
                   <Alert className="bg-red-500">
        <PopcornIcon onClick={emailalertdelete} />
        <AlertTitle >
         {emailerr}
        </AlertTitle>
      </Alert>
                </>
              }
             
            </div>
            <div className="grid gap-2 relative">
              <div className="flex items-center">
                <Label htmlFor="password"  className="text-white font-sans text-[14px]">Password</Label>
                 <div className='absolute left-[415px] top-[39px] text-white' onClick={showandwide}>
                                {showandhide?(
                                  <FaEye /> 
                                ):(
                                  
                                  <FaEyeSlash />
                                )
                                }
                              </div>
                <a
                  href="#"
                  className="  ml-auto inline-block text-sm underline-offset-4 hover:underline text-white"
                  onClick={forget}
                >
                  Forgot your password?
                </a>
              </div>
              <Input id="password"  type={showandhide ? "text" : "password"} className='
              ' required onChange={passi}/>
             {
              passworderr&&
                
                   <Alert className="bg-red-500">
        <PopcornIcon onClick={passwordealertdelete} />
        <AlertTitle >
         {passworderr}
        </AlertTitle>
      </Alert>
                
             }
             
            </div>
          </div>
        </form>
      </CardContent>
      <CardFooter className="flex-col gap-2">
        <Button type="submit" className="w-full text-black bg-blue-500 hover:bg-white" onClick={loginbtn}>
          Login
        </Button>
        <Button variant="outline" className=" mt-4 flex items-center gap-2 bg-white text-black border border-gray-300 hover:bg-gray-100"
        onClick={googlesinin}>
         <FcGoogle size={20} /> {/* Google icon */}
      Sign in with Google
        </Button>
      </CardFooter>
     <div>
     
     </div>
    </Card>
    
       </div>
      
      </div>
    </div>
     
  )
}


export default App