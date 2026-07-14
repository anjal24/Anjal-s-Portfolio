import React from 'react'
import proj1 from "../assets/proj1.jpg";
import proj2 from "../assets/proj2.jpg";
import proj3 from "../assets/proj3.png";
import proj4 from "../assets/proj4.png";
import proj5 from "../assets/proj5.png";


const Projects=()=>{
  const projects =[
{
  id: 1,
  image: proj1,
  title: "AI SaaS Application",
  desc: "An AI-powered SaaS application built with modern web technologies.",
  tech: ["HTML", "CSS", "JavaScript","React.js", "Node.js", "MongoDB"],
},
{
  id: 2,
  image: proj2,
  title: "Dailysabji.com",
  desc: "An online vegetable and grocery delivery platform.",
  tech: ["HTML", "CSS", "JavaScript","React.js", "Tailwind CSS", "API Integration" ,"database"]
},
{
  id: 3,
  image: proj3,
  title: "Gysphre",
  desc: "A responsive e-commerce web application developed during my internship with features like product listing, cart management, authentication, and order tracking.",
  tech: [
    "React.js",
    "Tailwind CSS",
    "Redux Toolkit",
    "JavaScript",
    
  ]
},
{
  id: 4,
  image: proj4,
  title: "Wedbazar",
  desc: "A modern wedding planning and vendor discovery platform that helps users explore venues, photographers, makeup artists, and other wedding services in one place.",
  tech: [
    "React.js",
     "Typescript",
    "Redux Toolkit",
    "API Integration",
    "MUI"
  ]
},
{
  id: 5,
  image: proj5,
  title: "WhatsApp Campaign Analytics Hub",
  desc: "A Professional-grade analytics dashbord for tracking marketing campaign performance, featuring KPI cards , trend analysis and conversion funnel .",
  tech: ["html","CSS",
    "React.js",
     "javascript",
    "Redux Toolkit",
    "tailwind css",
  ]
},


  ]

return(
  <section className='py-16 bg-gray-900' id='projects'>
    <div className='container mx-auto px-4 max-w-7xl'>
      <div className='text-center mb-10'>
<h2 className='text-4xl md:text-5xl font-extrabold text-white'>
  Projects.
</h2>
<div className='w-28 h-1 bg-primary mx-auto mt-2 rounded-2xl'>

</div>

      </div>
<div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
{projects.map((project)=>(
  <div key={project.id}
  className='bg-gray-800 rounded-lg overflow-hidden shadow-sm hover:shadow-lg hover:scale-105 transition-all duration-300'>
<img src={project.image} alt={project.title} className='w-full h-44 object-cover hover:opacity-90 transition-opacity duration-300'/>
<div className='p-4'>
  <h3 className='text-lg font-semibold text-white group-hover:text-primary transition-colors'>
{project.title}
  </h3>
<p className='text-gray-400 text-sm mt-1'>
  {project.desc}
</p>
<div className='flex flex-wrap gap-1.5 mt-3'>{ project.tech.map((tec, idx)=>(
  <span key={idx}
  className='text-xs px-2 py-0.5 bg-gray-700 text-gray-300 rounded hover:bg-primary hover:text-white transition-colors duration-300'>
{tec}
  </span>
)
)}

</div>
</div>
  </div>
)
)}
</div>

    </div>
  </section>

)
}
export default Projects;