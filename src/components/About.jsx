// components/About.jsx
import React from 'react'

const About = () => {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-16 text-gray-800">About Me</h2>
        
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-8 md:p-12">
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            Proactive Full-Stack Web Developer with experience in building scalable, responsive applications using PHP, React.js, and MySQL. 
            Passionate about clean UI/UX, efficient backend logic, and delivering impactful solutions through collaborative teamwork and modern development practices.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
            <div className="bg-indigo-50 p-6 rounded-xl text-center">
              <div className="text-3xl font-bold text-indigo-600 mb-2">2+</div>
              <div className="text-gray-700">Years Experience</div>
            </div>
            
            <div className="bg-purple-50 p-6 rounded-xl text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">10+</div>
              <div className="text-gray-700">Projects Completed</div>
            </div>
            
            <div className="bg-blue-50 p-6 rounded-xl text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">5+</div>
              <div className="text-gray-700">Technologies</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About