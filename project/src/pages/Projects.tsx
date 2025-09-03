import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Calendar, Users, Star } from 'lucide-react';

const Projects: React.FC = () => {
  const projects = [
    {
      id: 1,
      title: 'Dynamic Routing Optimization System',
      description: 'Advanced AI-powered routing system that optimizes delivery routes in real-time using machine learning algorithms and geographic data analysis.',
      image: 'https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      tags: ['Python', 'Machine Learning', 'Optimization', 'Geographic Analysis'],
      status: 'Completed',
      year: '2024',
      features: ['Real-time route optimization', 'Geographic data integration', 'ML prediction models', 'Performance analytics dashboard'],
      links: {
        demo: '#',
        github: '#',
      }
    },
    {
      id: 2,
      title: 'Ryze Platform',
      description: 'Comprehensive educational platform designed to elevate learning experiences through interactive content, personalized learning paths, and AI-driven recommendations.',
      image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      tags: ['React', 'Node.js', 'AI Recommendations', 'Education Technology'],
      status: 'Live',
      year: '2024',
      features: ['Personalized learning paths', 'AI content recommendations', 'Interactive assessments', 'Progress tracking'],
      links: {
        demo: '#',
        github: '#',
      }
    },
    {
      id: 3,
      title: 'EVE (Education via Entertainment)',
      description: 'Gamified learning platform that transforms complex programming concepts into engaging, interactive experiences for students of all levels.',
      image: 'https://images.pexels.com/photos/4144923/pexels-photo-4144923.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      tags: ['React', 'Game Development', 'Educational Technology', 'Interactive Design'],
      status: 'Beta',
      year: '2023',
      features: ['Gamified coding challenges', 'Interactive tutorials', 'Achievement system', 'Multiplayer coding competitions'],
      links: {
        demo: '#',
        github: '#',
      }
    },
    {
      id: 4,
      title: 'Cynotech Service Platform',
      description: 'Modern service website showcasing cutting-edge technology solutions with responsive design and comprehensive service offerings.',
      image: 'https://images.pexels.com/photos/5380642/pexels-photo-5380642.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
      tags: ['React', 'TypeScript', 'Full-Stack', 'Service Platform'],
      status: 'In Progress',
      year: '2025',
      features: ['Service portfolio showcase', 'Client management system', 'Real-time chat support', 'Analytics dashboard'],
      links: {
        demo: '#',
        github: '#',
      }
    },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
          Galactic Ventures
        </h1>
        <p className="text-gray-400 text-lg max-w-3xl mx-auto">
          Explore my constellation of projects that push the boundaries of AI, data science, and full-stack development
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            className="group bg-white/5 backdrop-blur-sm border border-purple-500/20 rounded-xl overflow-hidden hover:border-purple-400/40 transition-all duration-500 hover:transform hover:scale-[1.02]"
          >
            <div className="relative h-48 overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute top-4 right-4">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  project.status === 'Completed' ? 'bg-green-500/20 text-green-300 border border-green-500/30' :
                  project.status === 'Live' ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30' :
                  project.status === 'Beta' ? 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30' :
                  'bg-orange-500/20 text-orange-300 border border-orange-500/30'
                }`}>
                  {project.status}
                </span>
              </div>
            </div>

            <div className="p-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xl font-bold text-white group-hover:text-purple-300 transition-colors">
                  {project.title}
                </h3>
                <div className="flex items-center text-gray-400 text-sm">
                  <Calendar className="h-4 w-4 mr-1" />
                  {project.year}
                </div>
              </div>

              <p className="text-gray-400 mb-4 leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map((tag, tagIndex) => (
                  <span
                    key={tagIndex}
                    className="px-2 py-1 text-xs bg-purple-500/20 text-purple-300 rounded-md border border-purple-500/30"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mb-6">
                <h4 className="text-sm font-semibold text-purple-300 mb-2">Key Features:</h4>
                <ul className="space-y-1">
                  {project.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="text-gray-400 text-sm flex items-center">
                      <Star className="h-3 w-3 text-purple-400 mr-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex gap-3">
                <a
                  href={project.links.demo}
                  className="flex items-center px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg text-sm font-medium hover:from-purple-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-105"
                >
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Live Demo
                </a>
                <a
                  href={project.links.github}
                  className="flex items-center px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm font-medium transition-colors"
                >
                  <Github className="h-4 w-4 mr-2" />
                  Source Code
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Call to Action */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="mt-16 text-center bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-2xl p-8 backdrop-blur-sm border border-purple-500/30"
      >
        <h2 className="text-2xl font-bold mb-4 text-white">
          Interested in Collaboration?
        </h2>
        <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
          I'm always excited to work on innovative projects that make a meaningful impact. 
          Let's discuss how we can bring your ideas to life.
        </p>
        <a
          href="/contact"
          className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg font-semibold hover:from-purple-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-purple-500/25"
        >
          Start a Conversation
        </a>
      </motion.div>
    </div>
  );
};

export default Projects;