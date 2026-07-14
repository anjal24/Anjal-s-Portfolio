import React from "react";

const Footer=()=>{
  return(
    <footer className="mt-8 border z-10 border-t-[#33353F] border-1-trasparent border-r-transparent text-white">
      <div className="container p-12 flex justify-between flex flex-col  md:flex-row items-center gap-4 md:gap-0">
        <div className="text-white text-2xl text-3xl font-black cursor-pointer">
           Porfolio<span className="text-primary">.</span>
        </div>
        <p className="text-slate-600 text-sm md:text-base">
           Anjal Mishra.All right reserved.
        </p>
      </div>
    </footer>
  )
}
export default Footer;