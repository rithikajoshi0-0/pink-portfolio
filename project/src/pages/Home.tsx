import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Code, Brain, Database, Rocket } from 'lucide-react';
import { Link } from 'react-router-dom';
import RotatingEarth from '../components/RotatingEarth';

const Home: React.FC = () => {
  const expertise = [
    { icon: Brain, label: 'Artificial Intelligence', description: 'Machine learning, deep learning, and AI research' },
    { icon: Database, label: 'Data Science', description: 'Statistical analysis, data visualization, and insights' },
    { icon: Code, label: 'Full-Stack Development', description: 'Python, C programming, and modern web technologies' },
    { icon: Rocket, label: 'Algorithm Optimization', description: 'Dynamic routing systems and performance optimization' },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
                Rithika Joshi B
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 font-light">
              Artificial Intelligence and Data Science Expert
            </p>
            
            <p className="text-lg text-gray-400 leading-relaxed max-w-2xl">
              Pioneering the future through intelligent systems and data-driven solutions. 
              Specializing in AI research, full-stack development, and creating educational 
              platforms that bridge the gap between complex technology and accessible learning.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                to="/projects"
                className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg font-semibold hover:from-purple-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-purple-500/25"
              >
                Explore Projects <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link
                to="/resources"
                className="inline-flex items-center px-6 py-3 border border-purple-400/50 rounded-lg font-semibold hover:bg-purple-500/20 transition-all duration-300"
              >
                Browse Resources
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex justify-center"
          >
            <RotatingEarth />
          </motion.div>
        </div>
      </section>

      {/* Expertise Section */}
      <section className="py-20">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Areas of Expertise
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Combining cutting-edge technology with practical solutions to solve real-world challenges
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {expertise.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group p-6 rounded-xl bg-white/5 backdrop-blur-sm border border-purple-500/20 hover:border-purple-400/40 transition-all duration-300 hover:transform hover:scale-105"
            >
              <item.icon className="h-12 w-12 text-purple-400 mb-4 group-hover:text-purple-300 transition-colors" />
              <h3 className="text-xl font-semibold mb-2 text-white group-hover:text-purple-300 transition-colors">
                {item.label}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-2xl p-12 backdrop-blur-sm border border-purple-500/30"
        >
          <h2 className="text-3xl font-bold mb-4 text-white">
            Ready to Explore the Universe of Possibilities?
          </h2>
          <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
            Discover cutting-edge projects, valuable resources, and insights that can accelerate your journey in AI and development.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/resources"
              className="px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg font-semibold hover:from-purple-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-purple-500/25"
            >
              Start Learning
            </Link>
            <Link
              to="/contact"
              className="px-8 py-3 border border-purple-400/50 rounded-lg font-semibold hover:bg-purple-500/20 transition-all duration-300"
            >
              Get In Touch
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default Home;