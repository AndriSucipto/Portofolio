import React from 'react';
import { useInView } from '../hooks/useInView';
import type { Skill } from '../types';

const Skills: React.FC = () => {
  const { ref, isInView } = useInView();

  const skills: Skill[] = [
    { name: 'React', level: 95, category: 'frontend' },
    { name: 'TypeScript', level: 90, category: 'frontend' },
    { name: 'Node.js', level: 88, category: 'backend' },
    { name: 'Python', level: 85, category: 'backend' },
    { name: 'PostgreSQL', level: 82, category: 'database' },
    { name: 'MongoDB', level: 80, category: 'database' },
    { name: 'Docker', level: 75, category: 'tools' },
    { name: 'AWS', level: 78, category: 'tools' },
    { name: 'Next.js', level: 92, category: 'frontend' },
    { name: 'GraphQL', level: 85, category: 'backend' },
  ];

  const categories = {
    frontend: { name: 'Frontend', color: 'from-blue-500 to-cyan-500' },
    backend: { name: 'Backend', color: 'from-green-500 to-emerald-500' },
    database: { name: 'Database', color: 'from-purple-500 to-pink-500' },
    tools: { name: 'Tools & DevOps', color: 'from-orange-500 to-red-500' },
  };

  const groupedSkills = skills.reduce((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = [];
    }
    acc[skill.category].push(skill);
    return acc;
  }, {} as Record<string, Skill[]>);

  return (
    <section id="skills" className="py-20 bg-gray-900/50">
      <div className="max-w-6xl mx-auto px-6">
        <div 
          ref={ref}
          className={`transition-all duration-1000 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-4xl font-bold text-center mb-16">
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Skills & Technologies
            </span>
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {Object.entries(groupedSkills).map(([category, categorySkills]) => (
              <div 
                key={category}
                className="bg-gray-800/30 backdrop-blur-sm p-6 rounded-xl border border-gray-700"
              >
                <h3 className={`text-xl font-semibold mb-6 bg-gradient-to-r ${categories[category as keyof typeof categories].color} bg-clip-text text-transparent`}>
                  {categories[category as keyof typeof categories].name}
                </h3>
                
                <div className="space-y-4">
                  {categorySkills.map((skill, index) => (
                    <div key={skill.name}>
                      <div className="flex justify-between mb-2">
                        <span className="text-gray-300 font-medium">{skill.name}</span>
                        <span className="text-gray-400 text-sm">{skill.level}%</span>
                      </div>
                      <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                        <div 
                          className={`h-full bg-gradient-to-r ${categories[skill.category].color} rounded-full transition-all duration-1000 ease-out`}
                          style={{ 
                            width: isInView ? `${skill.level}%` : '0%',
                            transitionDelay: `${index * 100}ms`
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;