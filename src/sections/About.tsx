import React from 'react';
import { Code, Coffee, Lightbulb, Users } from 'lucide-react';
import { useInView } from '../hooks/useInView';

const About: React.FC = () => {
  const { ref, isInView } = useInView();

  const highlights = [
    {
      icon: Code,
      title: 'Clean Code',
      description: 'Writing maintainable and scalable code following best practices'
    },
    {
      icon: Lightbulb,
      title: 'Problem Solving',
      description: 'Creative solutions to complex technical challenges'
    },
    {
      icon: Users,
      title: 'Team Player',
      description: 'Collaborative approach with excellent communication skills'
    },
    {
      icon: Coffee,
      title: 'Continuous Learning',
      description: 'Always staying updated with latest technologies and trends'
    }
  ];

  return (
    <section id="about" className="py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div 
          ref={ref}
          className={`transition-all duration-1000 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-4xl font-bold text-center mb-16">
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              About Me
            </span>
          </h2>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="relative">
                <div className="w-full h-96 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl overflow-hidden">
                  <img
                    src="https://images.pexels.com/photos/3184394/pexels-photo-3184394.jpeg?auto=compress&cs=tinysrgb&w=800"
                    alt="Profile"
                    className="w-full h-full object-cover opacity-80"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-blue-500 rounded-full flex items-center justify-center">
                  <Code className="w-12 h-12 text-white" />
                </div>
              </div>
            </div>

            <div>
              <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                Hello! I'm John, a passionate full-stack developer with 5+ years of experience 
                creating digital solutions that make a difference. I specialize in building 
                exceptional web applications using modern technologies.
              </p>
              <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                My journey in tech started with curiosity and has evolved into a career focused 
                on crafting user-centered experiences. I believe in writing clean, efficient code 
                and collaborating effectively with teams to bring ideas to life.
              </p>

              <div className="grid sm:grid-cols-2 gap-6">
                {highlights.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <div 
                      key={index}
                      className={`bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border border-gray-700 hover:border-blue-500/50 transition-all duration-300 hover:scale-105 ${
                        isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                      }`}
                      style={{ transitionDelay: `${index * 100}ms` }}
                    >
                      <Icon className="w-8 h-8 text-blue-400 mb-3" />
                      <h3 className="text-white font-semibold mb-2">{item.title}</h3>
                      <p className="text-gray-400 text-sm">{item.description}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;