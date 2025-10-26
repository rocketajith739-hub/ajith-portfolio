// components/Education.jsx
import React from 'react'

const Education = () => {
  return (
    <section id="education" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-16 text-gray-800">Education</h2>
        
        <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="p-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
              <div>
                <h3 className="text-2xl font-bold text-gray-800">B.Sc. in Computer Science</h3>
                <p className="text-gray-600">First Class - 8.29/10 CGPA</p>
              </div>
              <div className="mt-2 md:mt-0">
                <span className="px-4 py-2 bg-indigo-100 text-indigo-700 rounded-full font-medium">
                  2019 – 2022
                </span>
              </div>
            </div>
            
            <p className="text-gray-700 font-medium">
              Manonmaniam Sundaranar University
            </p>
          </div>
        </div>
        
        {/* Declaration */}
        <div className="max-w-3xl mx-auto mt-12 bg-white rounded-2xl shadow-lg p-8">
          <h3 className="text-2xl font-bold text-center mb-6 text-gray-800">Declaration</h3>
          <p className="text-gray-700 text-center italic">
            I hereby declare that the information provided above is true and accurate to the best of my knowledge.
          </p>
          <div className="mt-8 text-center">
            <p className="text-gray-800 font-medium">AJITH KUMAR V</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Education