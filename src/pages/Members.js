import { useState, useEffect } from "react";
import MemberCard from "../components/MemberCard";
import { useGymStore } from "../store/gymStore";

export default function Members() {
  const members = useGymStore((state) => state.members);
  const isLoading = useGymStore((state) => state.isLoading);
  const error = useGymStore((state) => state.error);
  const fetchMembers = useGymStore((state) => state.fetchMembers);

  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");

  useEffect(() => {
    fetchMembers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const activeCount = members.filter(m => m.status === "active").length;
  const inactiveCount = members.filter(m => m.status === "inactive").length;

  const filteredMembers = members.filter(member => {
    const matchesSearch = member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         member.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === "All" || 
                         (filterStatus === "Active" && member.status === "active") ||
                         (filterStatus === "Inactive" && member.status === "inactive");
    return matchesSearch && matchesFilter;
  });

  if (isLoading) {
    return (
      <div className="p-8 flex items-center justify-center h-screen">
        <p className="text-white text-xl">Loading members...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8 flex items-center justify-center h-screen">
        <div className="text-red-400 p-8 bg-slate-800 rounded-lg border border-slate-700">
          <p className="text-xl font-bold">Error loading members</p>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 flex flex-col gap-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-white mb-2">Members Directory</h1>
        <p className="text-slate-400">Manage and monitor all gym members</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card-3d">
          <p className="text-sm font-medium text-slate-400 mb-2">Total Members</p>
          <p className="text-4xl font-bold text-white">{members.length}</p>
          <p className="text-xs text-slate-500 mt-2">Active subscription holders</p>
        </div>
        <div className="card-3d">
          <p className="text-sm font-medium text-slate-400 mb-2">Active Members</p>
          <p className="text-4xl font-bold text-emerald-400">{activeCount}</p>
          <p className="text-xs text-slate-500 mt-2">{Math.round((activeCount/members.length)*100)}% of total</p>
        </div>
        <div className="card-3d">
          <p className="text-sm font-medium text-slate-400 mb-2">Inactive Members</p>
          <p className="text-4xl font-bold text-amber-400">{inactiveCount}</p>
          <p className="text-xs text-slate-500 mt-2">Need engagement</p>
        </div>
      </div>

      {/* Search & Filter */}
      <div className="card-3d">
        <div className="space-y-4">
          <input
            type="text"
            placeholder="Search members by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input-3d w-full"
          />
          <div className="flex gap-2">
            {["All", "Active", "Inactive"].map((status) => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`px-5 py-2 rounded-lg font-semibold transition-all duration-300 ${
                  filterStatus === status
                    ? "bg-gradient-to-r from-teal-500 to-teal-600 text-white shadow-glow hover:shadow-4xl"
                    : "bg-slate-700/50 text-slate-300 hover:bg-slate-600/50 border border-slate-600/50"
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Members Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMembers.map((member) => (
          <MemberCard
            key={member.id}
            {...member}
          />
        ))}
      </div>

      {filteredMembers.length === 0 && (
        <div className="card-3d text-center py-12">
          <p className="text-slate-400 text-lg mb-2">No members found</p>
          <p className="text-slate-500 text-sm">Try adjusting your search filters</p>
        </div>
      )}
    </div>
  );
}
