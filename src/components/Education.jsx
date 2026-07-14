import { Computer, GraduationCap,Calendar, CheckCircle } from "lucide-react";
import React from "react";
import education from "../assets/education.png"
const Education = ()=>{
  const eductionData =[
    {
      id:1,
      degree: "Master of Computer Application (MCA)",
     institution: "Kamla Nehru Institute of Technology ,Sultanpur",
     duration:"2024-2026",
     details:"Recently completed MCA and developed skills in React.js, JavaScript, Tailwind CSS,, bootstrap,MUI, Redux toolkit,database management, and modern web application development."
    },
    {
  id: 2,
  degree: "Bachelor of Arts (B.A.) in Economics",
  institution: "University of Allahabad",
  duration: " 2024",
  details:
    "Graduated with a Bachelor of Arts in Economics."
},
    {
  id: 3,
  degree: "Intermediate (12th )",
  institution: "D.A.V. Inter College, Ballia ",
  duration: "2021",
  details:"Completed Intermediate education with a focus on Mathematics, Physics, and Chemistry"
},
    {
      
  id: 4,
  degree: "High School (10th )",
  institution: "D.A.V. Inter College",
  duration: "2019",
  details:
    "Completed High School with a strong academic foundation and interest in mathematics and science."
}
  ]
  return(
 <section className="text-white py-20 overflow-hidden" id="education"> 
  <div className="max-w-7xl mx-auto px-6 lg:px-16">
<div className="mb-16">
  {/* Left side */}
<p className="text-primary text-sm uppercase tracking-widest mb-2 font-semibold">
Learning Path
</p>
<h2 className="text-4xl md:text-5xl font-extrabold text-white"> 
  Education.
</h2>
</div>
<div className=" flex flex-col lg:flex-row items-center gap-16">
   <div className="w-full lg:w-5/12 flex justify-center lg:justify-start" data-aos="fade-right">
  <div className="relative">

    <div className="absolute h-full w-full z-0 p-2 translate-x-4 translate-y-4 rounded-2xl shadow-lg border border-cyan-500"></div>

    <div className="relative z-10 bg-[#111a3e] rounded-2xl overflow-hidden border border-[#1f1641]">

      <img src={education} alt="education" className=" w-64 h-64 md:w-96 md:h-120 object-cover transform transition-transform duration-500 hover:scale-110"/>
    </div>
    <div className="absolute top-4 -left-4 bg-primary/20 w-16 h-16 rounded-full blur-2xl"></div>
  </div>
</div>
{/* right */}
<div className="w-full lg:w-7/12 space-y-6" data-aos="fade-left">
{eductionData.map((education) =>(
  <div
  key={education.id}
  className="group relative p-6 rounded-2xl bg-[#111a3e] border border border-[#1f1641] transiton-all duration-300 hover:border-primary/50">

    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">

      <div className="flex items-center gap-3">
<div className="p-2 bg-[#050816] rounded-lg border border-primary/20 group-hover:border-primary transition-colors">
<GraduationCap className="text-primary" size={24}/>

</div>
      <div>
<h3 className= "text-lg font-bold text-white group-hover: text-primary transition-colors">{education.degree}</h3>
<p className="text-gray-400 text-sm">{education.institution}</p>
    </div>
    </div>
    <div className="flex items-center ggap-2 text-xs font-medium bg-[#050816] px-3 py-1 rounded-full border border-gray-700 w-fit">
      <Calendar size={12} className="text-primary"/>
      {education.duration}

    </div>
    </div>
    <p className="text-gray-400 text-sm leading-related mb-4">{education.details}</p>
    <div className="flex items-center gap-2 text-[10px] uppercase-wider text-primary font-bold">
      <CheckCircle size={12}/>
      Academic Excellence
    </div>
    </div>
))}

</div>

</div>
  </div>

</section>
  )
}
export default Education;