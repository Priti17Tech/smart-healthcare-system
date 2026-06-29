import React, { useState } from 'react';
import { MessageSquare, Star, Send, CheckCircle2 } from 'lucide-react';

const Feedback = () => {
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="max-w-3xl mx-auto animate-fade-in">
      <div className="mb-10 text-center">
        <div className="bg-blue-100 w-20 h-20 rounded-[1.5rem] flex items-center justify-center mx-auto mb-6 shadow-sm transform -rotate-6">
          <MessageSquare className="h-10 w-10 text-blue-600 transform rotate-6" />
        </div>
        <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Patient Feedback</h1>
        <p className="text-gray-500 text-lg">Your opinion matters! Help us improve our services.</p>
      </div>

      {!submitted ? (
        <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 p-8 md:p-14 line-clamp-none">
          <form onSubmit={handleSubmit} className="space-y-10">
            
            {/* Rating */}
            <div className="text-center bg-gray-50 p-8 rounded-3xl border border-gray-100">
              <label className="block text-xl font-bold text-gray-900 mb-6">How was your recent experience?</label>
              <div className="flex justify-center space-x-3">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    type="button"
                    key={star}
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoveredRating(star)}
                    onMouseLeave={() => setHoveredRating(0)}
                    className="focus:outline-none transition-transform hover:scale-110"
                  >
                    <Star 
                      className={`h-12 w-12 md:h-14 md:w-14 transition-colors ${
                        star <= (hoveredRating || rating) 
                          ? 'text-yellow-400 fill-yellow-400 drop-shadow-sm' 
                          : 'text-gray-200'
                      }`} 
                    />
                  </button>
                ))}
              </div>
              <p className="text-md font-bold text-blue-600 mt-6 h-6">
                {rating === 1 && "Very Poor 😞"}
                {rating === 2 && "Poor 😕"}
                {rating === 3 && "Average 😐"}
                {rating === 4 && "Good 🙂"}
                {rating === 5 && "Excellent! 🤩"}
              </p>
            </div>

            {/* Review Message */}
            <div>
              <label className="block text-md font-bold text-gray-700 mb-4">Write a review</label>
              <textarea 
                rows="6"
                required
                placeholder="Tell us what you liked or how we can improve..."
                className="w-full p-6 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-600 outline-none text-gray-800 transition-all resize-none shadow-sm focus:bg-white text-lg"
              ></textarea>
            </div>

            <button 
              type="submit" 
              disabled={rating === 0}
              className={`w-full py-5 rounded-2xl font-bold transition-all flex items-center justify-center text-xl ${
                rating === 0 
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed' 
                  : 'bg-blue-600 hover:bg-blue-700 text-white transform hover:-translate-y-1 shadow-lg hover:shadow-xl'
              }`}
            >
              Submit Feedback <Send className="ml-3 h-6 w-6" />
            </button>
          </form>
        </div>
      ) : (
        <div className="bg-white rounded-[2.5rem] shadow-xl border border-gray-100 p-16 text-center animate-fade-in relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-green-100 opacity-50 rounded-full blur-3xl -mr-20 -mt-20"></div>
          
          <div className="relative z-10 mx-auto w-28 h-28 bg-green-100 rounded-[2rem] flex items-center justify-center mb-8 shadow-inner transform rotate-12">
            <CheckCircle2 className="h-14 w-14 text-green-500 transform -rotate-12" />
          </div>
          <h2 className="text-4xl font-extrabold text-gray-900 mb-4 relative z-10 tracking-tight">Thank You!</h2>
          <p className="text-gray-600 text-xl max-w-sm mx-auto relative z-10 leading-relaxed">
            Your feedback has been submitted successfully. We appreciate your time to help us grow.
          </p>
        </div>
      )}
    </div>
  );
};

export default Feedback;
