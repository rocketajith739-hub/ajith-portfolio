// components/Projects.jsx
import React, { useState } from 'react'

const Projects = () => {
  const [activeProject, setActiveProject] = useState(0)

  const projects = [
    {
      title: "ToyStop E-commerce Web App & Nursery Garden Dashboard",
      technologies: ["React.js"],
      description: [
        "Built a dynamic React.js toy store with product filters, cart, and routing.",
        "Designed a plant inventory dashboard with real-time watering alerts and charts."
      ],
      category: "React.js"
    },
    {
      title: "Sudha Sundar Hospital Appointment System",
      technologies: ["PHP", "MySQL"],
      description: [
        "Developed an online appointment booking system that allows patients to schedule consultations with doctors.",
        "Managed both admin and user modules to handle appointments, doctor schedules, and patient data."
      ],
      category: "PHP / MySQL"
    },
    {
      title: "School Management Systems",
      technologies: ["PHP", "MySQL", "JavaScript"],
      description: [
        "Designed and implemented multi-user web applications for Alphonsa School, Bishop Remigius School, and The Vikasa School.",
        "Features include online exams, homework assignments, mark entry, and role-based login access for admins and staff."
      ],
      category: "PHP, MySQL, JS"
    },
    {
      title: "Dakshin Sahodaya School Sports Competition",
      technologies: ["PHP", "MySQL"],
      description: [
        "Built a multi-school competition registration and result management platform covering 2 districts.",
        "Enabled smooth student entry validation and automated result publishing for over 30 events."
      ],
      category: "PHP / MySQL"
    }
  ]

  return (
    <section id="projects" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-16 text-gray-800">Projects</h2>
        
        <div className="max-w-5xl mx-auto">
          {/* Project Navigation */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {projects.map((project, index) => (
              <button
                key={index}
                onClick={() => setActiveProject(index)}
                className={`px-4 py-2 rounded-full transition-all ${
                  activeProject === index 
                    ? 'bg-indigo-600 text-white' 
                    : 'bg-white text-gray-700 hover:bg-indigo-50'
                }`}
              >
                {project.category}
              </button>
            ))}
          </div>
          
          {/* Project Display */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="p-8">
              <div className="flex flex-col md:flex-row gap-8">
                <div className="md:w-2/3">
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">
                    {projects[activeProject].title}
                  </h3>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {projects[activeProject].technologies.map((tech, index) => (
                      <span key={index} className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm">
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <ul className="space-y-3">
                    {projects[activeProject].description.map((point, index) => (
                      <li key={index} className="flex items-start">
                        <svg className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-gray-700">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="md:w-1/3 flex items-center justify-center">
                  <div className="w-full h-48 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-xl flex items-center justify-center text-white font-bold text-lg">
                    Project Preview
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Projects