// components/Skills.jsx
import React from 'react'

const Skills = () => {
  const skills = [
    { name: 'React.js', level: 85, color: 'bg-blue-500' },
    { name: 'PHP', level: 80, color: 'bg-purple-500' },
    { name: 'MySQL', level: 75, color: 'bg-orange-500' },
    { name: 'JavaScript', level: 80, color: 'bg-yellow-500' },
    { name: 'Tailwind CSS', level: 70, color: 'bg-teal-500' },
    { name: 'Yii Framework', level: 65, color: 'bg-green-500' },
  ]

  return (
    <section id="skills" className="py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-16 text-gray-800">Skills & Technologies</h2>
        
        <div className="max-w-3xl mx-auto">
          {skills.map((skill, index) => (
            <div key={index} className="mb-6">
              <div className="flex justify-between mb-2">
                <span className="font-medium text-gray-700">{skill.name}</span>
                <span className="text-gray-500">{skill.level}%</span>
              </div>
              <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                <div 
                  className={`h-full ${skill.color} rounded-full transition-all duration-1000 ease-out`}
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {['HTML5', 'CSS3', 'Git', 'REST APIs', 'UI/UX Design', 'Responsive Design', 'Problem Solving', 'Team Collaboration'].map((skill, index) => (
            <div key={index} className="bg-white p-4 rounded-lg shadow-md text-center border border-gray-100 hover:shadow-lg transition-shadow">
              {skill}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills