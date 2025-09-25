import { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const QuizResults = () => {
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const { user, token } = useContext(AuthContext);

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const res = await axios.get('/api/auth/me', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        
        if (res.data.data && res.data.data.quiz_score) {
          setResults(res.data.data.quiz_score);
        } else {
          setError('No quiz results found. Please take the quiz first.');
        }
        setLoading(false);
      } catch (err) {
        setError('Failed to load your quiz results. Please try again later.');
        setLoading(false);
      }
    };

    fetchResults();
  }, [token]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto">
          <div className="bg-red-50 border-l-4 border-red-400 p-4 mb-6">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-red-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-red-700">{error}</p>
              </div>
            </div>
          </div>
          <div className="text-center">
            <Link to="/quiz" className="inline-block bg-blue-600 text-white px-6 py-3 rounded-md font-semibold hover:bg-blue-700 transition">
              Take the Quiz
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Sort streams by score in descending order
  const sortedStreams = Object.entries(results)
    .sort(([, scoreA], [, scoreB]) => scoreB - scoreA);
  
  // Get the top stream
  const [topStream, topScore] = sortedStreams[0];

  // Map stream names to more readable formats and descriptions
  const streamInfo = {
    science: {
      name: 'Science',
      description: 'You have a strong analytical mind and aptitude for scientific concepts. Careers in research, medicine, engineering, or technology might be a great fit for you.',
      careers: ['Doctor', 'Engineer', 'Research Scientist', 'Data Analyst', 'Pharmacist']
    },
    commerce: {
      name: 'Commerce',
      description: 'You show excellent business acumen and understanding of economic principles. Consider careers in finance, business management, entrepreneurship, or marketing.',
      careers: ['Accountant', 'Business Analyst', 'Financial Advisor', 'Marketing Manager', 'Entrepreneur']
    },
    arts: {
      name: 'Arts & Humanities',
      description: 'You demonstrate creativity and strong communication skills. Careers in writing, design, teaching, social work, or media could be excellent choices for you.',
      careers: ['Content Writer', 'Graphic Designer', 'Teacher', 'Social Worker', 'Journalist']
    },
    vocational: {
      name: 'Vocational & Skill-based',
      description: 'You have practical skills and hands-on abilities. Consider careers in technical trades, hospitality, beauty, or creative production.',
      careers: ['Electrician', 'Chef', 'Fashion Designer', 'Interior Decorator', 'Photographer']
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white shadow-md rounded-lg overflow-hidden">
          {/* Header */}
          <div className="bg-blue-600 text-white p-6">
            <h1 className="text-2xl font-bold">Your Career Assessment Results</h1>
            <p className="mt-2">Based on your responses, we've analyzed your interests and aptitudes</p>
          </div>

          {/* Results Summary */}
          <div className="p-6 border-b">
            <h2 className="text-xl font-semibold mb-4">Your Top Recommendation</h2>
            <div className="bg-blue-50 p-4 rounded-lg">
              <div className="flex items-center mb-3">
                <div className="bg-blue-100 rounded-full p-2 mr-3">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold">{streamInfo[topStream]?.name || topStream}</h3>
              </div>
              <p className="text-gray-700 mb-4">{streamInfo[topStream]?.description || 'This stream aligns well with your interests and abilities.'}</p>
              
              <h4 className="font-medium mb-2">Potential Career Paths:</h4>
              <div className="flex flex-wrap gap-2 mb-4">
                {streamInfo[topStream]?.careers.map((career, index) => (
                  <span key={index} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                    {career}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Detailed Scores */}
          <div className="p-6">
            <h2 className="text-xl font-semibold mb-4">Your Stream Compatibility</h2>
            <div className="space-y-4">
              {sortedStreams.map(([stream, score]) => (
                <div key={stream} className="mb-4">
                  <div className="flex justify-between mb-1">
                    <span className="font-medium">{streamInfo[stream]?.name || stream}</span>
                    <span>{Math.round(score)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <div 
                      className="bg-blue-600 h-2.5 rounded-full" 
                      style={{ width: `${score}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Next Steps */}
          <div className="p-6 bg-gray-50">
            <h2 className="text-xl font-semibold mb-4">Next Steps</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <Link 
                to="/colleges" 
                className="flex items-center p-4 bg-white border rounded-lg hover:bg-blue-50 transition"
              >
                <div className="bg-blue-100 rounded-full p-2 mr-3">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-medium">Explore Colleges</h3>
                  <p className="text-sm text-gray-600">Find institutions offering programs in your recommended streams</p>
                </div>
              </Link>
              <Link 
                to="/profile" 
                className="flex items-center p-4 bg-white border rounded-lg hover:bg-blue-50 transition"
              >
                <div className="bg-blue-100 rounded-full p-2 mr-3">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-medium">Update Your Profile</h3>
                  <p className="text-sm text-gray-600">Add more details to get personalized recommendations</p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuizResults;