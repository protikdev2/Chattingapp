import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar"
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"
import { IoHomeOutline,  } from "react-icons/io5";
import { IoSettingsOutline } from "react-icons/io5";
import { LiaFacebookMessenger } from "react-icons/lia";
import { IoMdNotificationsOutline } from "react-icons/io";
import Profilepic from '../../assets/profilepic.jpeg';
import { MdOutlineLogout } from "react-icons/md";
import { useNavigate } from "react-router-dom";



import { Link } from "react-router-dom"

import {
  LayoutDashboard,
  User,
  Phone,
  CreditCard,
} from "lucide-react"
import { useState } from "react";

export default function AppSidebar() {
  let[logoutconform,setLogoutconform]=useState(false)
    
    let Navegate=useNavigate()
    const Inboxpage=()=>{
        Navegate("/inbox")
        setLogoutconform(false)
    };
    const Homepage=()=>{
        Navegate("/Home")
        setLogoutconform(false)
    };
    const Notificationpage=()=>{
        Navegate("/notifigation")
        setLogoutconform(false)
    };
    const Settingpage=()=>{
        Navegate("/setting")
        setLogoutconform(false)
    };
    const logconformyes=()=>{
      setLogoutconform(true)
    };
    const confrombtn=()=>{
      Navegate("/login")
      setLogoutconform(false)
    };
    const cancelbtn=()=>{
      setLogoutconform(false)
    };


  return (
   <div className="items-center  ">
    
    <Sidebar>
      <SidebarContent>

        <SidebarGroup>
           <Avatar className="bg-red-500 w-[79px] h-[79px] mb-2 ml-3">
        <AvatarImage src={Profilepic} />
        <AvatarFallback>CN</AvatarFallback>
      </Avatar>

          <SidebarGroupContent>
            <SidebarMenu>

              {/* Home */}
              <button onClick={Homepage} type="button" className="flex gap-2 items-center mt-[55px] ml-3 mb-[35px]">
                <IoHomeOutline className="text-2xl"/>
                <label htmlFor="Home" className="text-[16px] font-sans">
                    Home
                </label>
              </button>

              {/* inbox */}
              <button onClick={Inboxpage} type="button" className="flex gap-2 items-center mt-2 ml-3 mb-[35px]">
                
              <LiaFacebookMessenger  className="text-2xl"/>
                <label htmlFor="Inbox"  className="text-[16px] font-sans">
                    Inbox
                </label>
              </button>
              

              {/* Notification */}
              <button onClick={Notificationpage} type="button" className="flex gap-2 items-center mt-2 ml-3 mb-[35px]">
                
              <IoMdNotificationsOutline className="text-2xl"/>
                <label htmlFor="Inbox"  className="text-[16px] font-sans">
                    Notifications
                </label>
              </button>

              {/* Settings */}
             <button onClick={Settingpage} type="button" className="flex gap-2 items-center mt-2 ml-3 mb-[35px]">
                
              <IoSettingsOutline className="text-2xl"/>
                <label htmlFor="Inbox"  className="text-[16px] font-sans">
                    Settings
                </label>
              </button>

              {/* Log out */}
               <button type="button" onClick={logconformyes} className="flex gap-2 items-center mt-[85px] ">
               <MdOutlineLogout className="text-2xl ml-3" />
                <label htmlFor="Home" className="text-[16px] font-sans">
                    Log Out
                </label>
              </button>
              {
                logoutconform &&
                <>
                <p onClick={confrombtn} className="text-[15px] font-sans font-medium px-3 py-3 shadow-2 bg-red-500 text-white inline mt-2 text-center">Confrom</p>
                <p onClick={cancelbtn} className="text-[15px] font-sans font-medium px-3 py-3 shadow-2 bg-green-500 text-white inline mt-2 text-center">Cancel</p>
                </>
              }

            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

      </SidebarContent>
    </Sidebar>
   </div>
  )
}
