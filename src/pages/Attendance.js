import { useState, useEffect } from "react";
import { useGymStore } from "../store/gymStore";

export default function Attendance() {
  const attendance = useGymStore((state) => state.attendance);
  const members = useGymStore((state) => state.members);
  const isLoading = useGymStore((state) => state.isLoading);
  const error = useGymStore((state) => state.error);
  const checkInMember = useGymStore((state) => state.checkInMember);
  const fetchAttendance = useGymStore((state) => state.fetchAttendance);

  const [dateFilter, setDateFilter] = useState("today");

  useEffect(() => {
    fetchAttendance();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const checkedInCount = attendance.filter(a => a.status === "checked-in").length;
  const pendingCount = attendance.filter(a => a.status === "absent").length;
  const attendanceRate = 72;

  const handleCheckIn = (memberId, memberName) => {
    checkInMember(memberId, memberName);
  };

  if (isLoading) {
    return (
      <div className="p-8 flex items-center justify-center h-screen">
        <p className="text-white text-xl">Loading attendance...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8 flex items-center justify-center h-screen">
        <div className="text-red-400 p-8 bg-slate-800 rounded-lg border border-slate-700">
          <p className="text-xl font-bold">Error loading attendance</p>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 flex flex-col gap-8">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">Attendance Tracking</h1>
          <p className="text-slate-400">Real-time member check-in management</p>
        </div>
        <div className="flex gap-2">
          {["today", "week", "month"].map((period) => (
            <button
              key={period}
              onClick={() => setDateFilter(period)}
              className={`px-5 py-2 rounded-lg font-semibold transition-all duration-300 ${
                dateFilter === period
                  ? "bg-gradient-to-r from-teal-500 to-teal-600 text-white shadow-glow hover:shadow-4xl"
                  : "bg-slate-700/50 text-slate-300 hover:bg-slate-600/50 border border-slate-600/50"
              }`}
            >
              {period.charAt(0).toUpperCase() + period.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card-3d">
          <p className="text-sm font-medium text-slate-400">Checked In</p>
          <p className="text-4xl font-bold text-emerald-400 mt-2">{checkedInCount}</p>
          <p className="text-xs text-slate-500 mt-2">Active now</p>
        </div>
        <div className="card-3d">
          <p className="text-sm font-medium text-slate-400">Pending</p>
          <p className="text-4xl font-bold text-amber-400 mt-2">{pendingCount}</p>
          <p className="text-xs text-slate-500 mt-2">Waiting</p>
        </div>
        <div className="card-3d">
          <p className="text-sm font-medium text-slate-400">Attendance Rate</p>
          <p className="text-4xl font-bold text-blue-400 mt-2">{attendanceRate}%</p>
          <p className="text-xs text-slate-500 mt-2">vs 68% average</p>
        </div>
        <div className="card-3d">
          <p className="text-sm font-medium text-slate-400">Peak Hours</p>
          <p className="text-3xl font-bold text-purple-400 mt-2">6-9 AM</p>
          <p className="text-xs text-slate-500 mt-2">Most active</p>
        </div>
      </div>

      {/* Attendance Table */}
      <div className="card-3d overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-900 border-b border-slate-600">
                <th className="px-6 py-4 text-left text-slate-400 font-semibold text-sm">Member</th>
                <th className="px-6 py-4 text-left text-slate-400 font-semibold text-sm">Plan</th>
                <th className="px-6 py-4 text-left text-slate-400 font-semibold text-sm">Check-In Time</th>
                <th className="px-6 py-4 text-left text-slate-400 font-semibold text-sm">Status</th>
                <th className="px-6 py-4 text-left text-slate-400 font-semibold text-sm">Action</th>
              </tr>
            </thead>
            <tbody>
              {attendance.map((record) => {
                const member = members.find(m => m.id === record.memberId);
                return (
                  <tr key={record.id} className="border-b border-slate-600/50 hover:bg-slate-700/30 transition-colors duration-200">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-teal-500 to-teal-600 flex items-center justify-center text-white font-bold text-sm shadow-glow">
                          {record.memberName.charAt(0)}
                        </div>
                        <p className="text-white font-medium">{record.memberName}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-300 text-sm">{member?.plan || 'N/A'}</td>
                    <td className={`px-6 py-4 text-sm font-medium ${record.status === 'checked-in' ? 'text-emerald-400' : 'text-slate-500'}`}>
                      {record.checkInTime || '—'}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                        record.status === 'checked-in'
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                          : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                      }`}>
                        {record.status === 'checked-in' ? '✓ Checked In' : '⏳ Pending'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      {record.status === 'absent' ? (
                        <button
                          onClick={() => handleCheckIn(record.memberId, record.memberName)}
                          className="btn-3d text-sm px-4 py-2"
                        >
                          Check In
                        </button>
                      ) : (
                        <button
                          disabled
                          className="px-4 py-2 rounded-lg text-sm font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 cursor-not-allowed opacity-70"
                        >
                          ✓ Checked
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Daily Statistics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Hourly Distribution */}
        <div className="card-3d">
          <h2 className="text-xl font-bold text-white mb-6">Check-in Distribution</h2>
          <div className="space-y-4">
            {[
              { hour: "5-6 AM", count: 2, percentage: 11 },
              { hour: "6-7 AM", count: 5, percentage: 28 },
              { hour: "7-8 AM", count: 6, percentage: 33 },
              { hour: "8-9 AM", count: 3, percentage: 17 },
              { hour: "9+ AM", count: 2, percentage: 11 },
            ].map((slot) => (
              <div key={slot.hour} className="flex items-center gap-3">
                <span className="w-12 text-sm font-medium text-slate-500">{slot.hour}</span>
                <div className="flex-1 bg-slate-700/30 rounded-full h-8 overflow-hidden border border-slate-600/50">
                  <div
                    className="h-full bg-gradient-to-r from-teal-500 to-teal-400 flex items-center justify-end pr-3 transition-all duration-300 hover:shadow-glow"
                    style={{ width: `${slot.percentage}%` }}
                  >
                    {slot.percentage > 20 && (
                      <span className="text-white text-xs font-bold">{slot.count}</span>
                    )}
                  </div>
                </div>
                <span className="w-8 text-right text-sm text-slate-500">{slot.percentage}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Insights */}
        <div className="card-3d">
          <h2 className="text-xl font-bold text-white mb-6">Today's Insights</h2>
          <div className="space-y-3">
            <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/30 hover:border-blue-400/50 hover:bg-blue-500/15 transition-all duration-300">
              <p className="text-blue-300 font-semibold text-sm mb-1">🔔 Peak Time Alert</p>
              <p className="text-slate-300 text-sm">Peak activity between 6-8 AM. Ensure staff availability.</p>
            </div>
            <div className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/30 hover:border-emerald-400/50 hover:bg-emerald-500/15 transition-all duration-300">
              <p className="text-emerald-300 font-semibold text-sm mb-1">✓ Above Average</p>
              <p className="text-slate-300 text-sm">Attendance is 4% above monthly average. Great engagement!</p>
            </div>
            <div className="p-4 rounded-lg bg-amber-500/10 border border-amber-500/30 hover:border-amber-400/50 hover:bg-amber-500/15 transition-all duration-300">
              <p className="text-amber-300 font-semibold text-sm mb-1">⚠ Follow Up Needed</p>
              <p className="text-slate-300 text-sm">{pendingCount} members haven't checked in yet.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
