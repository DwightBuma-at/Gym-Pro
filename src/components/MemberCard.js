export default function MemberCard({ name, email, joinDate, status, phone, plan, id }) {
  const getMemberInitials = (fullName) => {
    return fullName
      .split(" ")
      .map((n) => n.charAt(0))
      .join("")
      .toUpperCase();
  };

  const daysSinceJoin = Math.floor(
    (new Date() - new Date(joinDate)) / (1000 * 60 * 60 * 24)
  );

  return (
    <div className="card-3d group hover:shadow-4xl transform hover:scale-105 transition-all duration-300 animate-float">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-teal-500 to-teal-600 flex items-center justify-center text-white font-bold text-lg shadow-glow group-hover:from-teal-400 group-hover:to-teal-500 transition-all group-hover:shadow-4xl">
            {getMemberInitials(name)}
          </div>
          <div>
            <h3 className="text-lg font-bold text-white group-hover:text-teal-300 transition-colors">{name}</h3>
            <p className="text-slate-400 text-sm">{plan}</p>
          </div>
        </div>
        <div className={`px-3 py-1 rounded-full text-xs font-bold ${
          status === "active" 
            ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30" 
            : "bg-amber-500/20 text-amber-300 border border-amber-500/30"
        }`}>
          {status === "active" ? "● Active" : "● Inactive"}
        </div>
      </div>

      {/* Details */}
      <div className="space-y-3 mb-4 pb-4 border-b border-slate-600/50">
        <div className="flex items-center gap-2">
          <svg className="w-4 h-4 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
          <a href={`mailto:${email}`} className="text-sm text-teal-400 hover:text-teal-300 transition-colors truncate">
            {email}
          </a>
        </div>
        <div className="flex items-center gap-2">
          <svg className="w-4 h-4 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 00.948.684l1.498 4.493a1 1 0 00.502.756l2.73 1.365a1 1 0 001.006-.193l3.748-3.748a2 2 0 012.828 0l1.414 1.414a2 2 0 010 2.828l-3.748 3.748a1 1 0 00-.193 1.006l1.365 2.73a1 1 0 00.756.502l4.493 1.498a1 1 0 00.684.948v3.28a2 2 0 01-2 2h-1a16 16 0 01-16-16V5z" />
          </svg>
          <span className="text-sm text-slate-300">{phone}</span>
        </div>
      </div>

      {/* Metadata */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-xs text-slate-400">Member Since</p>
          <p className="text-sm font-semibold text-white">{joinDate}</p>
          <p className="text-xs text-slate-500 mt-1">{daysSinceJoin} days ago</p>
        </div>
        <div>
          <p className="text-xs text-slate-400 text-right">Status</p>
          <p className={`text-sm font-bold text-right ${status === "active" ? "text-emerald-400" : "text-amber-400"}`}>
            {status}
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-2">
        <button className="flex-1 btn-3d text-sm">Edit</button>
        <button className="flex-1 px-4 py-2 text-sm font-medium rounded-lg bg-slate-700/50 text-slate-300 hover:bg-slate-600/50 border border-slate-600/50 hover:border-teal-400/30 transition-all duration-300">
          Details
        </button>
      </div>
    </div>
  );
}
