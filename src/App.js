import { BrowserRouter as Router, Routes, Route, Link, useLocation } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Attendance from "./pages/Attendance";
import Members from "./pages/Members";
import ErrorBoundary from "./components/ErrorBoundary";
import "./App.css";

function AppContent() {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const getNavLinkClasses = (path) => `
    px-6 py-3 text-sm font-medium rounded-lg transition-all duration-300 flex items-center gap-3
    ${isActive(path) 
      ? 'bg-gradient-to-r from-slate-600 to-slate-700 text-white border-l-4 border-teal-400 shadow-glow' 
      : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
    }
  `;

  return (
    <div className="flex h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Sidebar - 3D Design */}
      <div className="w-64 bg-gradient-to-b from-slate-800 to-slate-900 border-r border-slate-700 shadow-4xl flex flex-col">
        {/* Logo Section */}
        <div className="p-8 border-b border-slate-700 bg-gradient-to-r from-slate-800/50 to-slate-900/50">
          <h1 className="text-2xl font-bold text-glow">GymPro</h1>
          <p className="text-xs text-slate-400 mt-1">Management System</p>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 flex flex-col gap-1 overflow-y-auto">
          <Link
            to="/"
            className={getNavLinkClasses("/")}
          >
            <span>📊</span>
            <span>Dashboard</span>
          </Link>

          <Link
            to="/members"
            className={getNavLinkClasses("/members")}
          >
            <span>👥</span>
            <span>Members</span>
          </Link>

          <Link
            to="/attendance"
            className={getNavLinkClasses("/attendance")}
          >
            <span>✓</span>
            <span>Attendance</span>
          </Link>
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-slate-700 text-center text-xs text-slate-500">
          <p>© 2024 GymPro</p>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar - 3D Design with Gradient */}
        <div className="h-16 bg-gradient-to-r from-slate-800 to-slate-700 border-b border-slate-600 shadow-lg flex items-center justify-between px-8">
          <h2 className="text-xl font-semibold text-white">
            {location.pathname === "/" && "Dashboard"}
            {location.pathname === "/members" && "Members Management"}
            {location.pathname === "/attendance" && "Attendance Tracking"}
          </h2>
          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-400 hover:text-teal-400 transition-colors duration-200 rounded-lg hover:bg-slate-700/50">
              🔔
            </button>
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-teal-500 to-teal-600 flex items-center justify-center text-white font-bold shadow-glow hover:shadow-4xl transition-all duration-300 hover:scale-105">
              A
            </div>
          </div>
        </div>

        {/* Page Content - Scrollable */}
        <div className="flex-1 overflow-auto bg-gradient-to-b from-slate-900 to-slate-900/50">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/attendance" element={<Attendance />} />
            <Route path="/members" element={<Members />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <Router>
        <AppContent />
      </Router>
    </ErrorBoundary>
  );
}

export default App;
