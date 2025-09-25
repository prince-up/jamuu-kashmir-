import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-6">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between">
          <div className="mb-4 md:mb-0">
            <h3 className="text-xl font-bold mb-2">Digital Career Guidance</h3>
            <p className="text-gray-300">Helping students find their path</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
            <div>
              <h4 className="text-lg font-semibold mb-2">Quick Links</h4>
              <ul className="space-y-1">
                <li><Link to="/" className="text-gray-300 hover:text-white">Home</Link></li>
                <li><Link to="/colleges" className="text-gray-300 hover:text-white">Colleges</Link></li>
                <li><Link to="/quiz" className="text-gray-300 hover:text-white">Career Quiz</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-2">Resources</h4>
              <ul className="space-y-1">
                <li><a href="#" className="text-gray-300 hover:text-white">Career Guides</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white">Scholarships</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white">Exam Calendar</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-6 pt-6 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} Digital Career Guidance Platform. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;