import React from "react";
import { ChevronDown, Github, Linkedin, Mail } from "lucide-react";
import AnimatedText from "../components/AnimatedText";
import { useInView } from "../hooks/useInView";

const Hero: React.FC = () => {
  const { ref, isInView } = useInView();

  const scrollToNext = () => {
    const aboutSection = document.getElementById("about");
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center relative"
    >
      <div
        ref={ref}
        className={`max-w-4xl mx-auto px-6 text-center transition-all duration-1000 ${
          isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <div className="mb-8">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-blue-600 bg-clip-text text-transparent">
              Andri Sucipto
            </span>
          </h1>
          <h2 className="text-2xl md:text-3xl text-gray-300 mb-4">
            I'm a{" "}
            <AnimatedText
              texts={[
                "Full Stack Developer",
                "UI/UX Designer",
                "Problem Solver",
                "Tech Enthusiast",
              ]}
            />
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Passionate about creating exceptional digital experiences through
            clean code and innovative design. I turn ideas into reality with
            modern technologies and best practices.
          </p>
        </div>

        <div className="flex justify-center space-x-6 mb-12">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-gray-800 rounded-full hover:bg-blue-600 transition-all duration-300 hover:scale-110 group"
          >
            <Github className="w-6 h-6 text-gray-300 group-hover:text-white" />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-gray-800 rounded-full hover:bg-blue-600 transition-all duration-300 hover:scale-110 group"
          >
            <Linkedin className="w-6 h-6 text-gray-300 group-hover:text-white" />
          </a>
          <a
            href="mailto:john@example.com"
            className="p-3 bg-gray-800 rounded-full hover:bg-blue-600 transition-all duration-300 hover:scale-110 group"
          >
            <Mail className="w-6 h-6 text-gray-300 group-hover:text-white" />
          </a>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => scrollToNext()}
            className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-medium hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 hover:scale-105"
          >
            View My Work
          </button>
          <a
            href="/resume.pdf"
            download
            className="px-8 py-3 border border-blue-500 text-blue-400 rounded-lg font-medium hover:bg-blue-500 hover:text-white transition-all duration-300"
          >
            Download Resume
          </a>
        </div>
      </div>

      <button
        onClick={scrollToNext}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce text-gray-400 hover:text-blue-400 transition-colors duration-300"
      >
        <ChevronDown size={32} />
      </button>
    </section>
  );
};

export default Hero;
