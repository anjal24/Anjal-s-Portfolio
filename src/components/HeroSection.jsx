import React from "react";
import { Download } from "lucide-react";
import photo from '../assets/photo.jpeg';
const HeroSection = () => {
  return (
    <section className="relative w-full" data-aos="zoom-in-up">
      <div className="absolute top-0 inset-0 h-64 flex items-start">
        <div className="h-24 w-2/3 bg-linear-to-br from-[#0c7fac] blur-2xl invisible opacity-50"></div>
      </div>

      <div className="w-full px-5 sm:px-8 md:px-12 lg:px-8 max-w-5xl lg:max-w-7xl mx-auto relative">
        <div className="grid lg:grid-cols-2 gap-10 xl:gap-14 relative pt-24 lg:max-w-none max-w-2xl md:max-w-3xl mx-auto">
          <div className="lg:py-6">
            <div className="text-center lg:text-left">
              <h1 className="pt-4 text-white font-bold text-4xl md:text-5xl lg:text-6xl">
                Hi, I'am{" "}
                <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-cyan-200">
                  Anjal!
                </span>
                👋
              </h1>
            </div>

            <p className="text-gray-300 pt-8 text-center lg:text-left mx-auto max-w-xl">
              A Passionate Frontend Developer, I love transforming ideas into
              interactive and visually appealing web experiences. Currently
              focused on building modern, responsive websites with React.js and
              Tailwind CSS.
            </p>

            <div className="flex items-center gap-3 pt-9 flex-col sm:flex-row">
              <button className="px-6 md:px-7 py-3 rounded-full relative group w-full sm:w-max flex justify-center">
                <span className="absolute inset-0 rounded-3xl group-hover:scale-105 origin-center transition-all ease-in-out bg-primary border-2 border-transparent"></span>

                <span className="relative flex items-center justify-center text-white">
                  Hire Me
                </span>
              </button>

              <button className="border border-cyan-400 px-6 md:px-7 py-3 rounded-full relative group w-full sm:w-max flex justify-center">
                <div className="hover:scale-105 transition-all ease-in-out flex justify-center items-center relative">
                  <div className="svg-container flex items-center">
                    <Download size={18} className="text-primary" />

                    <div className="download-loader text-white hidden"></div>

                    <a
                      href="/Anjal Mish CV.pdf"
                      download="Anjal Mish CV.pdf"
                      className="pl-2 text-primary"
                    >
                      Download Resume
                    </a>
                  </div>
                </div>
              </button>
            </div>
          </div>

          <div className="lg:h-full md:flex">
            <div className="flex w-full h-96 min-h-96 lg:min-h-[none] lg:h-full items-center relative">
              <div className="absolute z-0 top-1/2 -translate-y-1/2-translate-y-1/2 w-1/2 w-5/6 right-0 h-[calc(80%+20px)] bg-linear-to-r opacity-25 from-[#0c64ac] to-primary blur-2xl">
             </div>
             {/* <div className="h-[500px] w-[360px] rounded-full overflow-hidden border-4 border-cyan-500"> */}
             <div className="relative w-[320px] h-[450px] rounded-[60%_40%_30%_70%_/60%_30%_70%_40%] border-2 border-cyan-500 shadow-[0_0_40px_rgba(34,211,238,0,4)] overflow-hidden flex items-center justify-center">
  <img
    src={photo}
    alt="Anjal"
    width="500"
    height= "auto"
    loading="lazy"
    className="w-full h-full rounded-[60%_40%_30%_70%_/60%_30%_70%_40%] object-cover"
  />
</div>
            </div>
            
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;