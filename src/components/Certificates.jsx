import React from "react";
import { Award, ShieldCheck, Calendar, ExternalLink } from "lucide-react";

const Certificates = () => {
  const certifications = [
    {
      id: 1,
      title: "AI & ML Internship",
      issuer: "Cybrrix IT Solutions",
      date: "2025",
      desc: "Completed AI/ML & Cybersecurity internship.",
      link: "/ai-certificate.jpg"
    },
    {
  id: 2,
  title: "Technology Job Simulation",
  issuer: "Deloitte (Forage)",
  date: "June 2025",
  desc: "Completed practical tasks in Coding & Development.",
  link: "/deloitte-cert.pdf"
},
    {
  id: 3,
  title: "Interview Preparation Workshop",
  issuer: "Progressive Literary & Cultural Society (India)",
  date: "June 2022",
  desc: "Certificate of Appreciation for successfully participating in the interview preparation workshop.",
  link: "/plcs.jpeg"
},
    {
  id: 4,
  title: "HTML5 - The Language",
  issuer: "Wingspan",
  date: "2025",
  desc: "Successfully completed the HTML5 course covering the fundamentals of modern web development.",
  link: "/html.pdf"
},
    {
      id: 5,
      title: "CSS",
      issuer: "Wingspan",
      date: "2025",
      desc: "Successfully completed the CSS3 course covering modern web styling and responsive design.",
      link: "/css.pdf"
    
    }
  ];

  return (
    <section className="text-white py-20" id="certificates">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        
        {/* Heading */}
        <div className="mb-16">
          <p className="text-primary text-sm uppercase tracking-wider mb-2 font-semibold">
            Achievements
          </p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white">
            Certifications.
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert) => (
            <div
              key={cert.id}
              className="group relative bg-[#111a3e] border border-[#1f1641] p-6 rounded-2xl transition-all duration-300 hover:border-primary/50 hover:shadow-[0_0_20px_-5px_rgba(6,162,194,0.2)]"
            >
              
              {/* Icon */}
              <div className="absolute -top-4 -right-4 bg-primary p-3 rounded-xl shadow-lg transform group-hover:rotate-12 transition-transform">
                <Award className="text-white" size={24} />
              </div>

              {/* Issuer + Date */}
              <div className="flex items-center gap-4 mb-4 text-xs text-gray-400">
                <span className="flex items-center gap-1">
                  <ShieldCheck size={14} className="text-primary" />
                  {cert.issuer}
                </span>

                <span className="flex items-center gap-1">
                  <Calendar size={14} />
                  {cert.date}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                {cert.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 text-sm mb-6 line-clamp-2">
                {cert.desc}
              </p>

              {/* Link */}
              <a
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-primary 
                hover:text-white transition-colors border-b border-transparent hover:border-white pb-1"
              >
                View Certificate <ExternalLink size={14} />
              </a>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Certificates;