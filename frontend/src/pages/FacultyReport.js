import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, Users, TrendingUp, MessageSquare, AlertCircle } from 'lucide-react';
import { Bar, Radar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import { getSession, getFeedbackReport } from '@/utils/auth';
import { feedbackCriteria } from '@/data/mockData';
import { GlassCard } from '@/components/GlassCard';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Title,
  Tooltip,
  Legend
);

export default function FacultyReport() {
  const navigate = useNavigate();
  const location = useLocation();
  const { class_id, class_name, subject } = location.state || {};

  const [report, setReport] = useState(null);

  useEffect(() => {
    const session = getSession();
    if (!session || session.role !== 'faculty') {
      navigate('/');
      return;
    }

    if (!class_id || !subject) {
      navigate('/faculty/dashboard');
      return;
    }

    const feedbackReport = getFeedbackReport(class_id, subject, session.email);
    setReport(feedbackReport);
  }, [navigate, class_id, subject]);

  if (!report) return null;

  // Chart options
  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 5,
        grid: {
          color: 'rgba(255, 255, 255, 0.05)'
        },
        ticks: {
          color: '#94a3b8',
          font: {
            family: 'Inter'
          }
        }
      },
      x: {
        grid: {
          display: false
        },
        ticks: {
          color: '#94a3b8',
          font: {
            family: 'Inter'
          }
        }
      }
    }
  };

  // Bar chart data
  const barChartData = {
    labels: feedbackCriteria.map((c, i) => `C${i + 1}`),
    datasets: [
      {
        label: 'Average Rating',
        data: report.average_ratings,
        backgroundColor: 'rgba(99, 102, 241, 0.8)',
        borderColor: 'rgba(99, 102, 241, 1)',
        borderWidth: 2,
        borderRadius: 8
      }
    ]
  };

  // Radar chart options
  const radarOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      }
    },
    scales: {
      r: {
        beginAtZero: true,
        max: 5,
        ticks: {
          stepSize: 1,
          color: '#94a3b8',
          backdropColor: 'transparent',
          font: {
            family: 'Inter'
          }
        },
        grid: {
          color: 'rgba(255, 255, 255, 0.1)'
        },
        pointLabels: {
          color: '#94a3b8',
          font: {
            family: 'Inter',
            size: 11
          }
        }
      }
    }
  };

  // Radar chart data
  const radarChartData = {
    labels: feedbackCriteria.map((c, i) => `C${i + 1}`),
    datasets: [
      {
        label: 'Performance',
        data: report.average_ratings,
        backgroundColor: 'rgba(20, 184, 166, 0.2)',
        borderColor: 'rgba(20, 184, 166, 1)',
        borderWidth: 2,
        pointBackgroundColor: 'rgba(20, 184, 166, 1)',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: 'rgba(20, 184, 166, 1)'
      }
    ]
  };

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Background decorations */}
      <div className="fixed top-0 right-0 w-96 h-96 bg-teal-600/10 rounded-full blur-3xl"></div>
      <div className="fixed bottom-0 left-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl"></div>

      {/* Header */}
      <div className="relative z-10 border-b border-white/5 bg-slate-900/30 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <button
            onClick={() => navigate('/faculty/dashboard')}
            className="flex items-center gap-2 text-slate-400 hover:text-teal-400 transition-colors"
            data-testid="back-button"
          >
            <ArrowLeft size={20} />
            <span>Back to Dashboard</span>
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-black tracking-tighter text-white mb-3">
            Feedback Report
          </h1>
          <div className="flex flex-col gap-2">
            <p className="text-xl text-teal-400">{subject}</p>
            <p className="text-slate-400">{class_name}</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <GlassCard>
            <div className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-indigo-600/20 flex items-center justify-center">
                  <Users className="text-indigo-400" size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Total Students</p>
                  <p className="text-3xl font-bold text-white">{report.total_students}</p>
                </div>
              </div>
            </div>
          </GlassCard>

          <GlassCard>
            <div className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-teal-600/20 flex items-center justify-center">
                  <TrendingUp className="text-teal-400" size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Responses</p>
                  <p className="text-3xl font-bold text-white">{report.submitted_count}</p>
                </div>
              </div>
            </div>
          </GlassCard>

          <GlassCard>
            <div className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-cyan-600/20 flex items-center justify-center">
                  <TrendingUp className="text-cyan-400" size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Response Rate</p>
                  <p className="text-3xl font-bold text-white">{report.response_rate}%</p>
                </div>
              </div>
            </div>
          </GlassCard>
        </div>

        {report.submitted_count === 0 ? (
          <GlassCard>
            <div className="p-12 text-center">
              <AlertCircle className="mx-auto text-slate-600 mb-4" size={48} />
              <h3 className="text-xl font-semibold text-slate-300 mb-2">No Feedback Yet</h3>
              <p className="text-slate-400">Students haven't submitted feedback for this subject yet.</p>
            </div>
          </GlassCard>
        ) : (
          <>
            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              {/* Bar Chart */}
              <GlassCard>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-slate-200 mb-4">Average Ratings per Criterion</h3>
                  <div className="h-80">
                    <Bar data={barChartData} options={chartOptions} />
                  </div>
                </div>
              </GlassCard>

              {/* Radar Chart */}
              <GlassCard>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-slate-200 mb-4">Performance Distribution</h3>
                  <div className="h-80">
                    <Radar data={radarChartData} options={radarOptions} />
                  </div>
                </div>
              </GlassCard>
            </div>

            {/* Criteria Legend */}
            <GlassCard className="mb-8">
              <div className="p-6">
                <h3 className="text-lg font-semibold text-slate-200 mb-4">Criteria Reference</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {feedbackCriteria.map((criterion, index) => (
                    <div key={index} className="flex gap-3">
                      <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-indigo-600/20 flex items-center justify-center">
                        <span className="text-indigo-400 font-bold text-sm">C{index + 1}</span>
                      </div>
                      <div>
                        <p className="text-white text-sm">{criterion}</p>
                        <p className="text-cyan-400 font-semibold text-sm">
                          {report.average_ratings[index].toFixed(2)} / 5.00
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </GlassCard>

            {/* Anonymous Comments */}
            {report.comments.length > 0 && (
              <GlassCard>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <MessageSquare className="text-cyan-400" size={24} />
                    <div>
                      <h3 className="text-lg font-semibold text-slate-200">Anonymous Comments</h3>
                      <p className="text-sm text-slate-500">{report.comments.length} students shared their thoughts</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    {report.comments.map((comment, index) => (
                      <div
                        key={index}
                        className="bg-slate-950/50 border border-slate-800 rounded-lg p-4"
                        data-testid={`comment-${index}`}
                      >
                        <p className="text-slate-300 leading-relaxed">{comment}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </GlassCard>
            )}
          </>
        )}
      </div>
    </div>
  );
}
