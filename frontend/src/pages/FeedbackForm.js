import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, Send, MessageSquare } from 'lucide-react';
import { getSession, submitFeedback } from '@/utils/auth';
import { feedbackCriteria } from '@/data/mockData';
import { GlassCard } from '@/components/GlassCard';
import { StarRating } from '@/components/StarRating';

export default function FeedbackForm() {
  const navigate = useNavigate();
  const location = useLocation();
  const { subject, faculty_name, faculty_email, class_id } = location.state || {};

  const [ratings, setRatings] = useState(Array(6).fill(0));
  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleRatingChange = (criteriaIndex, rating) => {
    const newRatings = [...ratings];
    newRatings[criteriaIndex] = rating;
    setRatings(newRatings);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Validate all ratings are provided
    if (ratings.some(r => r === 0)) {
      setError('Please rate all criteria before submitting.');
      return;
    }

    setIsSubmitting(true);

    // Simulate submission delay
    setTimeout(() => {
      const user = getSession();
      const result = submitFeedback({
        student_email: user.email,
        class_id,
        subject,
        faculty_email,
        ratings,
        comment
      });

      if (result.success) {
        navigate('/student/dashboard');
      } else {
        setError(result.message);
        setIsSubmitting(false);
      }
    }, 800);
  };

  if (!subject || !faculty_name) {
    navigate('/student/dashboard');
    return null;
  }

  const allRated = !ratings.some(r => r === 0);

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Background decorations */}
      <div className="fixed top-0 right-0 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl"></div>
      <div className="fixed bottom-0 left-0 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl"></div>

      {/* Header */}
      <div className="relative z-10 border-b border-white/5 bg-slate-900/30 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-6 py-4">
          <button
            onClick={() => navigate('/student/dashboard')}
            className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors"
            data-testid="back-button"
          >
            <ArrowLeft size={20} />
            <span>Back to Dashboard</span>
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-black tracking-tighter text-white mb-3">
            Feedback Form
          </h1>
          <div className="flex flex-col gap-2">
            <p className="text-xl text-cyan-400">{subject}</p>
            <p className="text-slate-400">Faculty: {faculty_name}</p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <GlassCard>
            <div className="p-8 space-y-8">
              <div className="border-b border-slate-800 pb-6">
                <h3 className="text-lg font-semibold text-slate-200 mb-2">Rate the Following Criteria</h3>
                <p className="text-sm text-slate-400">Rate each criterion from 1 (Poor) to 5 (Excellent)</p>
              </div>

              {/* Criteria Ratings */}
              {feedbackCriteria.map((criterion, index) => (
                <div key={index} className="space-y-3">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h4 className="text-white font-medium mb-1">{criterion}</h4>
                      <p className="text-xs text-slate-500">
                        {ratings[index] === 0 ? 'Not rated' : 
                         ratings[index] === 1 ? 'Poor' :
                         ratings[index] === 2 ? 'Below Average' :
                         ratings[index] === 3 ? 'Average' :
                         ratings[index] === 4 ? 'Good' : 'Excellent'}
                      </p>
                    </div>
                    <StarRating
                      rating={ratings[index]}
                      onRatingChange={(rating) => handleRatingChange(index, rating)}
                    />
                  </div>
                  {index < feedbackCriteria.length - 1 && (
                    <div className="border-b border-slate-800/50"></div>
                  )}
                </div>
              ))}

              {/* Comment Section */}
              <div className="pt-6 border-t border-slate-800">
                <label className="block text-white font-medium mb-3 flex items-center gap-2">
                  <MessageSquare size={20} className="text-cyan-400" />
                  Additional Comments (Optional & Anonymous)
                </label>
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Share your thoughts, suggestions, or concerns here..."
                  rows={5}
                  className="w-full bg-slate-950/50 border border-slate-800 text-white placeholder-slate-600 rounded-lg focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 p-4 outline-none resize-none"
                  data-testid="comment-input"
                />
                <p className="text-xs text-slate-500 mt-2">
                  Your identity will remain completely anonymous. Comments will be randomized before being shown to faculty.
                </p>
              </div>

              {/* Error Message */}
              {error && (
                <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3 text-red-400 text-sm" data-testid="error-message">
                  {error}
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting || !allRated}
                className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-4 px-8 rounded-full shadow-lg shadow-indigo-500/20 transition-all transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                data-testid="submit-button"
              >
                {isSubmitting ? (
                  <span>Submitting...</span>
                ) : (
                  <>
                    <Send size={20} />
                    <span>Submit Feedback</span>
                  </>
                )}
              </button>

              <p className="text-center text-sm text-slate-500">
                Once submitted, you cannot modify your response
              </p>
            </div>
          </GlassCard>
        </form>
      </div>
    </div>
  );
}
