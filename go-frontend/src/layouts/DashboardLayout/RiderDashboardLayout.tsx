import SearchBar from "../../components/Searchbar";
import { Icon } from "@iconify/react";
import { logo, ProfileImage } from "../../assets/images";
import RoleSelector from "../../components/RoleSelector";
import { useState } from "react";
import { VendorMain } from "../../components/Main";

function RiderDashboardLayout() {
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const [selected, setSelected] = useState<string>("Dashboard");
  return (
    <div className="flex relative bg-bgColor">
        {/* Left Section for desktop */}
        <div className="z-30 hidden sm:block fixed overflow-y-scroll h-screen bg-white w-[300px] inset-shadow-4xl text-bodyText">
            <div className="flex items-center gap-2 p-4 w-full border-b-1 border-bgColor">
                <img src={logo} className="size-12" alt="logo"/>
                <h1 className="font-bold text-black  text-xl sm:text-2xl">KiaChow</h1>
            </div>
            {/* Search bar */}
            <div className="w-full flex justify-center items-center py-4">
              <SearchBar />
            </div>
            {/* Role selector */}
            <div className="p-4 flex flex-col gap-2 font-extrabold" >
              <p>Role Selector</p>
              <RoleSelector />
            </div>
            {/* Main */}
            <div className="p-4 flex flex-col gap-2 font-extrabold" >
              <p>Main</p>
              <VendorMain setMenuOpen={setMenuOpen} selected={selected} setSelected={setSelected}/>
              
            </div>
            
        </div>
        {/* Left Section */}
        {menuOpen && <div className="z-30 sm:block fixed overflow-y-scroll h-screen bg-white w-[250px] inset-shadow-4xl text-bodyText">
            <div className="fixed opacity-100 bg-white top-0 left-0 w-[250px] flex items-center justify-between gap-2 p-4  border-b-1 border-bgColor">
                <div className="flex items-center justify-end  gap-2 ">
                  <img src={logo} className="size-12" alt="logo"/>
                  <h1 className="font-bold text-black  text-xl sm:text-2xl">KiaChow</h1>
                </div>
                <Icon  onClick={()=>{setMenuOpen(false)}} color="red" icon="proicons:cancel" className=" shadow-sm sm:hidden size-8 cursor-pointer"/>
            </div>
            {/* Search bar */}
            <div className="mt-[90px] w-full flex justify-center items-center py-4">
              <SearchBar />
            </div>
            {/* Role selector */}
            <div className="p-4 flex flex-col gap-2 font-extrabold" >
              <p>Role Selector</p>
              <RoleSelector />
            </div>
            {/* Main */}
            <div className="p-4 flex flex-col gap-2 font-extrabold" >
              <p>Main</p>
              <VendorMain setMenuOpen={setMenuOpen} selected={selected} setSelected={setSelected}/>
              
            </div>
            
        </div>}

      {/* Right Section */}
      <div className="relative w-[100%] sm:w-[calc(100%-300px)] sm:left-[300px] shadow-4xl mb-10 h-full bg-bgColor flex flex-col gap-4">
        <div className="fixed z-20 shadow-xl bg-white w-full sm:w-[calc(100%-300px)]  opacity-100 flex justify-between p-4">
          <h2 className="font-bold text-xl sm:text-2xl">{selected}</h2>
          <div className=" flex  justify-end gap-2 items-center">
            <Icon icon="mdi:bell-outline" className="hidden sm:block size-6 cursor-pointer"/>
            <img src={ProfileImage} alt="profile" className="size-8 border-3 border-primary rounded-full cursor-pointer"/> 
            <div className="sm:gap-0 flex cursor-pointer items-center">
              <p className="hidden sm:block font-bold text-xs sm:text-sm">John Doe</p>
              <Icon icon="mdi:chevron-down" className="hidden sm:block size-6 cursor-pointer"/>
              {!menuOpen && 
                <Icon  onClick={()=>{setMenuOpen(true)}} icon="solar:hamburger-menu-broken" className=" sm:hidden size-8 cursor-pointer"/>
              }
            </div>
          </div>
        </div>
        {/* Right section */}
        <div className="mt-20">
          <div className="flex flex-col items-center justify-center w-full h-screen  p-8 text-center animate-fadeIn">
            {/* Icon */}
            <div className=" p-6 rounded-full mb-6 animate-bounce">
                <Icon icon="mdi:construction" className="w-12 h-12 text-primary" />
            </div>

            {/* Title */}
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
                🚧 This Section is Not Ready Yet
            </h1>

            {/* Subtitle */}
            <p className="text-gray-600 mt-3 max-w-md">
                We’re currently working hard to bring this feature to life. Stay tuned —
                it will be worth the wait!
            </p>

            {/* Progress indicator */}
            <div className="w-64 mt-6 h-3 bg-gray-300 rounded-full overflow-hidden">
                <div className="h-full bg-primary animate-pulse w-1/2"></div>
            </div>

            {/* Small footer note */}
            <p className="mt-4 text-sm text-gray-500">~ The Kiachow Dev Team</p>
            </div>
          
        </div>
      </div>
    </div>
  );
}

export default RiderDashboardLayout;
