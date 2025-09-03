import React from 'react';
import { Github, Linkedin, Instagram, Mail, Heart } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="relative z-10 bg-black/20 backdrop-blur-md border-t border-purple-500/20 mt-20">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
              Rithika Joshi B
            </h3>
            <p className="text-gray-400 leading-relaxed">
              Artificial Intelligence and Data Science Expert passionate about creating innovative solutions 
              and sharing knowledge with the global developer community.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-purple-300">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="/resources" className="text-gray-400 hover:text-white transition-colors">Resource Center</a></li>
              <li><a href="/projects" className="text-gray-400 hover:text-white transition-colors">Project Showcase</a></li>
              <li><a href="/blog" className="text-gray-400 hover:text-white transition-colors">Stellar Insights</a></li>
              <li><a href="/contact" className="text-gray-400 hover:text-white transition-colors">Get in Touch</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-purple-300">Connect</h4>
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="p-3 rounded-lg bg-white/10 hover:bg-white/20 transition-colors group"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5 group-hover:text-purple-300 transition-colors" />
              </a>
              <a 
                href="#" 
                className="p-3 rounded-lg bg-white/10 hover:bg-white/20 transition-colors group"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5 group-hover:text-purple-300 transition-colors" />
              </a>
              <a 
                href="#" 
                className="p-3 rounded-lg bg-white/10 hover:bg-white/20 transition-colors group"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5 group-hover:text-purple-300 transition-colors" />
              </a>
              <a 
                href="mailto:rithika@example.com" 
                className="p-3 rounded-lg bg-white/10 hover:bg-white/20 transition-colors group"
                aria-label="Email"
              >
                <Mail className="h-5 w-5 group-hover:text-purple-300 transition-colors" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-purple-500/20 mt-8 pt-6 text-center">
          <p className="text-gray-400 flex items-center justify-center">
            Made with <Heart className="h-4 w-4 mx-1 text-red-400" /> by Rithika Joshi B • © 2025 All rights reserved
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;