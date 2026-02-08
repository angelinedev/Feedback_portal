import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, FileText, CheckCircle, Clock, BookOpen } from 'lucide-react';
import { getSession, clearSession, getStudentFeedbackForms, getClassInfo } from '@/utils/auth';
import { GlassCard } from '@/components/GlassCard';

export default function StudentDashboard() {
  const [user, setUser] = useState(null);
  const [feedbackForms, setFeedbackForms] = useState([]);
  const [classInfo, setClassInfo] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const session = getSession();
    if (!session || session.role !== 'student') {
      navigate('/');
      return;
    }
    
    setUser(session);
    const forms = getStudentFeedbackForms(session.class_id, session.email);
    setFeedbackForms(forms);
    setClassInfo(getClassInfo(session.class_id));
  }, [navigate]);

  const handleLogout = () => {
    clearSession();
    navigate('/');
  };

  const handleFeedbackClick = (form) => {
    if (!form.is_submitted) {
      navigate('/student/feedback', { 
        state: { 
          subject: form.subject, 
          faculty_name: form.faculty_name,
          faculty_email: form.faculty_email,
          class_id: form.class_id
        } 
      });
    }
  };

  if (!user) return null;

  const pendingCount = feedbackForms.filter(f => !f.is_submitted).length;
  const submittedCount = feedbackForms.filter(f => f.is_submitted).length;

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Background decorations */}
      <div className="fixed top-0 left-0 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl"></div>
      <div className="fixed bottom-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>

      {/* Header */}
      <div className="relative z-10 border-b border-white/5 bg-slate-900/30 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-white flex items-center gap-3">
                <BookOpen className="text-cyan-400" />
                FeedLoop v2
              </h1>
              <p className="text-slate-400 text-sm mt-1">Student Portal</p>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white font-medium py-2 px-4 rounded-full border border-slate-700 transition-all"
              data-testid="logout-button"
            >
              <LogOut size={18} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-12">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-4xl font-black tracking-tighter text-white mb-3">
            Welcome, <span className="text-cyan-400">{user.name}</span>
          </h2>
          <p className="text-slate-400 text-lg">
            {classInfo?.name || 'Your Class'} • {user.email}
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <GlassCard>
            <div className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-indigo-600/20 flex items-center justify-center">
                  <FileText className="text-indigo-400" size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Total Forms</p>
                  <p className="text-3xl font-bold text-white">{feedbackForms.length}</p>
                </div>
              </div>
            </div>
          </GlassCard>

          <GlassCard>
            <div className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-yellow-600/20 flex items-center justify-center">
                  <Clock className="text-yellow-400" size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Pending</p>
                  <p className="text-3xl font-bold text-white">{pendingCount}</p>
                </div>
              </div>
            </div>
          </GlassCard>

          <GlassCard>
            <div className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-green-600/20 flex items-center justify-center">
                  <CheckCircle className="text-green-400" size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Submitted</p>
                  <p className="text-3xl font-bold text-white">{submittedCount}</p>
                </div>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Feedback Forms List */}
        <div>
          <h3 className="text-2xl font-bold text-slate-100 mb-6">Your Feedback Forms</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {feedbackForms.map((form, index) => (
              <GlassCard 
                key={index} 
                hover={!form.is_submitted}
                className="group"
              >
                <div 
                  className={`p-6 ${!form.is_submitted ? 'cursor-pointer' : 'cursor-default'}`}
                  onClick={() => handleFeedbackClick(form)}
                  data-testid={`feedback-form-${index}`}
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                      <h4 className="text-xl font-semibold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                        {form.subject}
                      </h4>
                      <p className="text-slate-400 text-sm">Faculty: {form.faculty_name}</p>
                    </div>
                    {form.is_submitted ? (
                      <div className="flex items-center gap-2 bg-green-500/10 border border-green-500/30 rounded-full px-3 py-1">
                        <CheckCircle size={16} className="text-green-400" />
                        <span className="text-green-400 text-xs font-medium">Submitted</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 bg-yellow-500/10 border border-yellow-500/30 rounded-full px-3 py-1">
                        <Clock size={16} className="text-yellow-400" />
                        <span className="text-yellow-400 text-xs font-medium">Pending</span>
                      </div>
                    )}
                  </div>
                  
                  {!form.is_submitted && (
                    <button 
                      className="w-full bg-indigo-600/20 hover:bg-indigo-600 border border-indigo-500/50 text-indigo-300 hover:text-white font-medium py-2 px-4 rounded-lg transition-all group-hover:border-indigo-400"
                      data-testid={`submit-feedback-button-${index}`}
                    >
                      Submit Feedback
                    </button>
                  )}
                </div>
              </GlassCard>
            ))}
          </div>

          {feedbackForms.length === 0 && (
            <GlassCard>
              <div className="p-12 text-center">
                <FileText className="mx-auto text-slate-600 mb-4" size={48} />
                <p className="text-slate-400">No feedback forms assigned yet.</p>
              </div>
            </GlassCard>
          )}
        </div>
      </div>
    </div>
  );
}
