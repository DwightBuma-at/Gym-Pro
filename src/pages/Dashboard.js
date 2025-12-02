import { useGymStore } from "../store/gymStore";
import { useEffect } from "react";

export default function Dashboard() {
  const stats = useGymStore((state) => state.stats);
  const isLoading = useGymStore((state) => state.isLoading);
  const error = useGymStore((state) => state.error);
  const fetchDashboardData = useGymStore((state) => state.fetchMembers);

  useEffect(() => {
    fetchDashboardData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const statCards = [
    { value: stats.totalMembers.toLocaleString(), label: "Total Members", change: "+12.5%", icon: "👥" },
    { value: stats.activeSubscriptions.toLocaleString(), label: "Active Subscriptions", change: "+8.2%", icon: "✓" },
    { value: stats.inactiveMembers.toLocaleString(), label: "Inactive Members", change: "-3.1%", icon: "⏸" },
    { value: stats.checkInsToday.toLocaleString(), label: "Check-ins Today", change: "+24.3%", icon: "📊" }
  ];

  const recentActivity = [
    { id: 1, member: "Sarah Johnson", action: "Renewed membership", time: "2 hours ago", status: "success" },
    { id: 2, member: "John Doe", action: "Checked in", time: "1 hour ago", status: "success" },
    { id: 3, member: "Maria Cruz", action: "Membership expired", time: "3 hours ago", status: "warning" },
    { id: 4, member: "Leo Santos", action: "Updated profile", time: "5 hours ago", status: "success" },
    { id: 5, member: "Ahmed Hassan", action: "Started new plan", time: "1 day ago", status: "success" },
  ];

  if (isLoading) {
    return (
      <div className="p-8 flex items-center justify-center h-screen">
        <p className="text-white text-xl">Loading dashboard...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8 flex items-center justify-center h-screen">
        <div className="text-red-400 p-8 bg-slate-800 rounded-lg border border-slate-700">
          <p className="text-xl font-bold">Error loading dashboard</p>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 flex flex-col gap-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-white mb-2">Welcome back, Admin</h1>
        <p className="text-slate-400">Here's what's happening with your gym today</p>
      </div>

      {/* Stats Grid - 3D Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => (
          <div
            key={index}
            className="card-3d group"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <p className="text-sm font-medium text-slate-400">{stat.label}</p>
                <p className="text-4xl font-bold text-white mt-2">{stat.value}</p>
              </div>
              <span className="text-3xl group-hover:scale-110 transition-transform duration-300">{stat.icon}</span>
            </div>
            <div className="flex items-center gap-1 mt-4 text-teal-300 text-sm font-medium">
              ↑ {stat.change} from last month
            </div>
          </div>
        ))}
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <div className="lg:col-span-2 card-3d">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-white">Recent Activity</h2>
            <button className="text-slate-400 hover:text-white text-sm font-medium transition-colors">
              View All
            </button>
          </div>

          <div className="space-y-3">
            {recentActivity.map((activity) => (
              <div
                key={activity.id}
                className="flex items-center justify-between p-4 rounded-lg bg-slate-700/30 hover:bg-slate-700/50 transition-all duration-300 border border-slate-600/50 hover:border-teal-400/30"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-500/20 to-blue-500/20 flex items-center justify-center">
                    <span className="text-sm font-bold text-teal-300">
                      {activity.member.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="text-white font-medium">{activity.member}</p>
                    <p className="text-slate-400 text-sm">{activity.action}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${
                    activity.status === "success" 
                      ? "bg-emerald-500/20 text-emerald-300" 
                      : "bg-amber-500/20 text-amber-300"
                  }`}>
                    {activity.status === "success" ? "✓ Success" : "⚠ Warning"}
                  </span>
                  <p className="text-slate-500 text-xs mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Stats Sidebar */}
        <div className="space-y-6">
          {/* Attendance Rate */}
          <div className="card-3d">
            <h3 className="text-lg font-bold text-white mb-4">Attendance Rate</h3>
            <div className="flex items-center gap-4">
              <div className="relative w-24 h-24">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="45" fill="none" stroke="#334155" strokeWidth="8" />
                  <circle
                    cx="50"
                    cy="50"
                    r="45"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="8"
                    strokeDasharray={`${(72 / 100) * 283} 283`}
                    strokeLinecap="round"
                    className="text-teal-400"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-xl font-bold text-white">72%</span>
                </div>
              </div>
              <div>
                <p className="text-slate-400 text-sm">Expected: 80%</p>
                <p className="text-teal-300 text-sm font-medium mt-2">+2% vs last week</p>
              </div>
            </div>
          </div>

          {/* Revenue */}
          <div className="card-3d">
            <h3 className="text-lg font-bold text-white mb-4">Monthly Revenue</h3>
            <p className="text-3xl font-bold text-white">$24,580</p>
            <p className="text-slate-400 text-sm mt-2">From active memberships</p>
            <div className="mt-4 pt-4 border-t border-slate-600/50">
              <p className="text-teal-300 text-sm font-medium">↑ 15% from last month</p>
            </div>
          </div>
        </div>
      </div>

      {/* Weekly Engagement Chart */}
      <div className="card-3d">
        <h2 className="text-xl font-bold text-white mb-6">Weekly Engagement</h2>
        <div className="flex items-end justify-around h-40 gap-2">
          {[65, 78, 90, 82, 88, 75, 92].map((value, index) => (
            <div key={index} className="flex flex-col items-center flex-1">
              <div className="w-full bg-slate-700/30 rounded-t-lg overflow-hidden flex flex-col-reverse group cursor-pointer relative h-40 border border-slate-600/50 hover:border-teal-400/50 transition-all duration-300">
                <div
                  className="w-full bg-gradient-to-t from-teal-500 to-teal-400 transition-all duration-300 group-hover:from-teal-400 group-hover:to-teal-300 group-hover:shadow-glow"
                  style={{ height: `${value}%` }}
                />
              </div>
              <p className="text-slate-400 text-xs mt-2">
                {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][index]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
