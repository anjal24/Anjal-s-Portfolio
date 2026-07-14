import React from "react";
import { 
  Code,
  FileCode,
  Cpu,
  Palette,
  Layers,
  Database,
  GitBranch,
  Server,
  Smartphone,
  Plug,
  Briefcase,
  Building,
  Calendar,
   

} from "lucide-react";
const Experience =()=>{
  const Skills=[
    {
      id:1,
      name:"HTML & CSS",
      width: "90%",
      icon: Code,
    },
    
    {
    id:2,
      name:"Javascript",
      width:"90%" ,
      icon: FileCode,
  },
  {
    id:3,
      name:"React.js",
      width: "85%",
      icon: Cpu,
  },
  {
    id:4,
      name:"Tailwind css",
      width:"80%" ,
      icon: Palette
  },
  
  
  {
    id:5,
      name:"Bootstrap",
      width:"60%",
      icon: Layers
  },
  {
    id:6,
      name:"API Integration",
      width: "60%",
      icon: Plug
  },
  {
    id:7,
      name:"MySql",
      width:"70%" ,
      icon: Database
  },
  {
    id:8,
      name:"React Native",
      width:"55%" ,
      icon: Smartphone 
  },
  {
    id:9,
      name:"Git &Github",
      width:"80%" ,
      icon:GitBranch ,
  },
  {
    id:10,
      name:"Node.js",
      width:"60% ",
      icon: Server
  },
  {
    id:11,
      name:"Python",
      width:"70%" ,
      icon: Code
  },

  ];
  const Experiences= [
    {
      id:1,
      role:"Frontend Developer (Intern)",
      Company:"Wertone IT Services Private Limited" ,
      date:"jan 2026-june 2026"
    },
  ];
  return(
    <section className="text-white py-20 relative overflow-hidden" id="skills">
<div className="max-w-7xl mx-auto px-6 lg:px-16 relative z-10">
  <div className="grid md:grid-cols-2 gap-16 items-start">
<div data-aos="fade-right">
  <h2 className="text-4xl md:text-5xl font-extrabold mb-12"> Technical <span className="text-primary">Skills</span>
</h2>
<div className="space-y-8">
  {Skills.map((skill) => {
    const SkillIcon = skill.icon;

    return (
      <div key={skill.id} className="group">

        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            
            <div className="p-2 bg-[#111a3e] rounded-lg group-hover:bg-primary transition-colors duration-300">
              <SkillIcon size={20} className="text-primary group-hover:text-white" />
            </div>

            <span className="font-medium tracking-wide">
              {skill.name}
            </span>

          </div>

          <span className="text-primary font-bold">
            {skill.width}
          </span>
        </div>

        <div className="h-2 w-full bg-[#131d30] rounded-full p-0.5">
          <div
            className="h-full rounded-full bg-gradient-to-r from-primary to-cyan-400 shadow-[0_0_10px_#06a2c2]"
            style={{ width: skill.width }}
          />
        </div>

      </div>
    );
  })}
</div>

</div>
 {/* LEft side */}

<div className="fade-left">
  <h2 className="text-3xl md:text-5xl font-extrabold mb-12"> Work <span className="text-primary">Experience</span></h2>
<div className="space-y-6">
  {Experiences.map((exp)=>(
    <div key={(exp.id)}
    className="group relative p-6 rounded-2xl bg-[#1f1641] hover:border-primary/50 transition-all duration-300">
<div className="flex gap-4">
  <div className="shrink-0 mt-1">
    <div className="p-3 bg [#050816] rounded-xl border border-gray-800 group-hover:border-primary transition-colors">
      <Briefcase className="text-primary" size={24}/>
    </div>
</div>
<div className="grow">
  <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors">
{exp.role}
  </h3>
  <div className="flex flex-col sm:gap-4 mt-2 text-sm text-gray-400">
<span className="flex items-center gap-1.5">
<Building size={14} className="text-primary"/>
{exp.Company}
</span>
<span className="flex items-center gap-1.5">
  <Calendar size={14} className="text-primary"/>
  {exp.date}
</span>
  </div>
</div>
</div>
    </div>
  )
  
  )}

</div>

 

</div>
</div>
  </div>



    </section>
  )
}
export default Experience;   