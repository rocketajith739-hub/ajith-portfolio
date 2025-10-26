// components/Experience.jsx
import React from 'react'

const Experience = () => {
  const experiences = [
    {
      period: "2023 - Present",
      role: "Full-Stack Developer Internship (PHP & React.js)",
      company: "Private Organization",
      description: [
        "Developed an e-commerce site with product listings, user authentication, and order tracking.",
        "Built reusable React components and improved load speed by optimizing API calls.",
        "Implemented PHP-based backend modules and connected them with MySQL databases."
      ]
    },
    {
      period: "2022 - 2023",
      role: "Web Developer (PHP & Yii Framework)",
      company: "Rathna Softnet Technologies, Vadasery",
      description: [
        "Designed and developed web applications for school competitions, online exams, and hospital appointment systems using PHP and MySQL.",
        "Integrated real-time data processing for student ranking and competition results.",
        "Improved system performance by optimizing backend logic and database queries."
      ]
    }
  ]

  return (
    <section id="experience" className="py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-16 text-gray-800">Experience</h2>
        
        <div className="max-w-4xl mx-auto">
          {experiences.map((exp, index) => (
            <div key={index} className="mb-12 relative">
              {/* Timeline connector */}
              {index < experiences.length - 1 && (
                <div className="absolute left-6 top-16 w-0.5 h-full bg-indigo-200"></div>
              )}
              
              <div className="flex">
                {/* Timeline dot */}
                <div className="flex-shrink-0 w-12 h-12 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold z-10">
                  {index + 1}
                </div>
                
                {/* Content */}
                <div className="ml-6 flex-1">
                  <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                    <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-4">
                      <h3 className="text-xl font-bold text-gray-800">{exp.role}</h3>
                      <span className="text-indigo-600 font-medium mt-1 md:mt-0">{exp.period}</span>
                    </div>
                    
                    <p className="text-gray-600 font-medium mb-4">{exp.company}</p>
                    
                    <ul className="space-y-2">
                      {exp.description.map((item, idx) => (
                        <li key={idx} className="flex items-start">
                          <svg className="w-5 h-5 text-indigo-500 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <span className="text-gray-700">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience