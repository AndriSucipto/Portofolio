import React from 'react';
import { Calendar, MapPin } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import type { Experience } from '../types';

const Experience: React.FC = () => {
  const { ref, isInView } = useInView();

  const experiences: Experience[] = [
    {
      id: '1',
      company: 'TechCorp Solutions',
      position: 'Senior Full Stack Developer',
      duration: '2022 - Present',
      description: [
        'Led development of microservices architecture reducing system response time by 40%',
        'Mentored junior developers and conducted code reviews',
        'Implemented CI/CD pipelines improving deployment frequency by 300%',
        'Collaborated with product team to define technical requirements'
      ],
      technologies: ['React', 'Node.js', 'AWS', 'Docker', 'PostgreSQL']
    },
    {
      id: '2',
      company: 'Digital Innovations',
      position: 'Full Stack Developer',
      duration: '2020 - 2022',
      description: [
        'Developed and maintained 5+ web applications serving 10k+ users',
        'Optimized database queries resulting in 50% performance improvement',
        'Integrated third-party APIs and payment systems',
        'Participated in agile development process and sprint planning'
      ],
      technologies: ['Vue.js', 'Python', 'MongoDB', 'Redis', 'Stripe']
    },
    {
      id: '3',
      company: 'StartupHub',
      position: 'Frontend Developer',
      duration: '2019 - 2020',
      description: [
        'Built responsive web applications using modern frontend frameworks',
        'Implemented pixel-perfect designs from Figma mockups',
        'Collaborated with UX/UI designers to improve user experience',
        'Maintained code quality through testing and documentation'
      ],
      technologies: ['React', 'TypeScript', 'Sass', 'Jest', 'Webpack']
    }
  ];

  return (
    <section id="experience" className="py-20 bg-gray-900/50">
      <div className="max-w-4xl mx-auto px-6">
        <div 
          ref={ref}
          className={`transition-all duration-1000 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-4xl font-bold text-center mb-16">
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Work Experience
            </span>
          </h2>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 md:left-1/2 transform md:-translate-x-px top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 to-purple-500" />

            {experiences.map((exp, index) => (
              <div 
                key={exp.id}
                className={`relative flex items-center mb-12 ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                } ${isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                {/* Timeline dot */}
                <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 w-4 h-4 bg-blue-500 rounded-full border-4 border-gray-900 z-10" />

                <div className={`w-full md:w-1/2 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'} ml-16 md:ml-0`}>
                  <div className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border border-gray-700 hover:border-blue-500/50 transition-all duration-300">
                    <div className="flex items-center gap-2 text-blue-400 text-sm mb-2">
                      <Calendar className="w-4 h-4" />
                      {exp.duration}
                    </div>
                    
                    <h3 className="text-xl font-semibold text-white mb-1">
                      {exp.position}
                    </h3>
                    
                    <div className="flex items-center gap-2 text-gray-400 mb-4">
                      <MapPin className="w-4 h-4" />
                      {exp.company}
                    </div>

                    <ul className="text-gray-300 space-y-2 mb-4">
                      {exp.description.map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-2 flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 bg-blue-500/20 text-blue-300 text-xs rounded border border-blue-500/30"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;