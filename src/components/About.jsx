import React from 'react'
import image from '../assets/image.png';
const About =()=>
{
  return(
   <section id="about" className='text-white mt-16 relative overflow-hidden '>
    <div className='max-w-7xl mx-auto px-4 md:grid md:grid-cols-2 gap-12 items-center py-16 relative z-10'>
      <div data-aos="fade-right">
        <h2 className='text-4xl md:text-5xl font-extrabold text-white mb-6'>
          More <span className='text-primary'>About</span> Me
          </h2>
<p className='text-gray-400 text-base lg:text-lg mb-10 leading-relaxed'>
  I am a Frontend Developer currently gaining practical industry experience through an internship at Wertone IT Services Private Limited. I have completed hands-on work in building responsive and interactive web applications using HTML, CSS, JavaScript, React.js, Redux Toolkit, Tailwind CSS, Bootstrap, MUI, and API integration.
<br/><br/>
During my internship, I have been involved in learning real-time development workflows, improving UI/UX design, and working on frontend development tasks in a startup environment. I am passionate about creating clean, responsive, and user-friendly web interfaces and continuously improving my development skills through real-world projects.
</p>
<div className='grid grid-cols-3 gap-6 max-w-xl'>
  <div className='text-center rounded-2xl bg-[#111a3e] border-[#1f1641] p-5 transition-all duration-300 hover:border-primary/50'>
  <h3 className='text-primary font-bold text-2xl md:text-3xl'>+10</h3>
  <p className='text-xs text-gray-400 uppercase tracking-wider mt-0.5'>Skills</p>
</div>

  <div className='text-center rounded-2xl bg-[#111a3e] border-[#1f1641] p-5 transition-all duration-300 hover:border-primary/50'>
  <h3 className='text-primary font-bold text-2xl md:text-3xl'>6+</h3>
  <p className='text-xs text-gray-400 uppercase tracking-wider mt-0.5'>Project</p>
</div>


  <div className='text-center rounded-2xl bg-[#111a3e] border-[#1f1641] p-5 transition-all duration-300 hover:border-primary/50'>
  <h3 className='text-primary font-bold text-2xl md:text-3xl'>5+</h3>
  <p className='text-xs text-gray-400 uppercase tracking-wider mt-0.5'>Certificate</p>
</div>
  </div>
  </div>
{/* right side */}
<div className='mt-16 md:mt-0 flex justify-center lg:justify-end relative' data-aos="fade-left">
<div className='relative w-64 h-64 md:w-96 md:h-120' >
  <div className='absolute inset-0 z-0 rounded-full shadow-lg border border border-primary tranlate-x-4 translate-y-4'>
</div>
<div className='relative z-10 w-full h-full bg-[#111a3a] overflow-hidden border border-border-[#1f1641]'>
  <img src={image} alt="Image" className='w-full h-full object-cover transition-transform duration-500 hover:scale-110'/>

</div>
</div>
</div>
    </div>

   </section>
  )
}
export default About;