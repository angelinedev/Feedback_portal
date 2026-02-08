import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, BookOpen, TrendingUp, Eye } from 'lucide-react';
import { getSession, clearSession, getFacultyAssignments } from '@/utils/auth';
import { GlassCard } from '@/components/GlassCard';

export default function FacultyDashboard() {
  const [user, setUser] = useState(null);
  const [assignments, setAssignments] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const session = getSession();
    if (!session || session.role !== 'faculty') {
      navigate('/');
      return;
    }
    
    setUser(session);
    const facultyAssignments = getFacultyAssignments(session.email);
    setAssignments(facultyAssignments);
  }, [navigate]);

  const handleLogout = () => {
    clearSession();
    navigate('/');
  };

  const handleViewReport = (assignment) => {
    navigate('/faculty/report', { 
      state: { 
        class_id: assignment.class_id,
        class_name: assignment.class_name,
        subject: assignment.subject
      } 
    });
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Background decorations */}
      <div className="fixed top-0 left-0 w-96 h-96 bg-teal-600/10 rounded-full blur-3xl"></div>
      <div className="fixed bottom-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl"></div>

      {/* Header */}
      <div className="relative z-10 border-b border-white/5 bg-slate-900/30 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-white flex items-center gap-3">
                <TrendingUp className="text-teal-400" />
                FeedLoop v2
              </h1>
              <p className="text-slate-400 text-sm mt-1">Faculty Portal</p>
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
            Welcome, <span className="text-teal-400">{user.name}</span>
          </h2>
          <p className="text-slate-400 text-lg">{user.email}</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <GlassCard>
            <div className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-teal-600/20 flex items-center justify-center">
                  <BookOpen className="text-teal-400" size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Total Classes</p>
                  <p className="text-3xl font-bold text-white">{new Set(assignments.map(a => a.class_id)).size}</p>
                </div>
              </div>
            </div>
          </GlassCard>

          <GlassCard>
            <div className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-indigo-600/20 flex items-center justify-center">
                  <TrendingUp className="text-indigo-400" size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Total Subjects</p>
                  <p className="text-3xl font-bold text-white">{assignments.length}</p>
                </div>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Assignments List */}
        <div>
          <h3 className="text-2xl font-bold text-slate-100 mb-6">Your Feedback Reports</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {assignments.map((assignment, index) => (
              <GlassCard key={index} hover className="group">
                <div className="p-6">
                  <div className="mb-4">
                    <h4 className="text-xl font-semibold text-white mb-2 group-hover:text-teal-400 transition-colors">
                      {assignment.subject}
                    </h4>
                    <p className="text-slate-400 text-sm">{assignment.class_name}</p>
                  </div>
                  
                  <button 
                    onClick={() => handleViewReport(assignment)}
                    className="w-full bg-teal-600/20 hover:bg-teal-600 border border-teal-500/50 text-teal-300 hover:text-white font-medium py-2 px-4 rounded-lg transition-all flex items-center justify-center gap-2 group-hover:border-teal-400"
                    data-testid={`view-report-button-${index}`}
                  >
                    <Eye size={18} />
                    <span>View Report</span>
                  </button>
                </div>
              </GlassCard>
            ))}
          </div>

          {assignments.length === 0 && (
            <GlassCard>
              <div className="p-12 text-center">
                <BookOpen className="mx-auto text-slate-600 mb-4" size={48} />
                <p className="text-slate-400">No assignments found.</p>
              </div>
            </GlassCard>
          )}
        </div>
      </div>
    </div>
  );
}
