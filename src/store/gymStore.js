import { create } from 'zustand';

/**
 * GymPro Global State Store
 * Manages all application state using Zustand
 */
export const useGymStore = create((set) => ({
  // Members State
  members: [
    { id: 1, name: 'Sarah Johnson', email: 'sarah@example.com', phone: '+1 234 567 8901', status: 'active', plan: 'Premium', joinDate: '2023-01-15' },
    { id: 2, name: 'John Doe', email: 'john@example.com', phone: '+1 234 567 8902', status: 'active', plan: 'Basic', joinDate: '2023-06-20' },
    { id: 3, name: 'Maria Cruz', email: 'maria@example.com', phone: '+1 234 567 8903', status: 'inactive', plan: 'Basic', joinDate: '2022-12-10' },
    { id: 4, name: 'Leo Santos', email: 'leo@example.com', phone: '+1 234 567 8904', status: 'active', plan: 'Premium', joinDate: '2024-03-05' },
    { id: 5, name: 'Ahmed Hassan', email: 'ahmed@example.com', phone: '+1 234 567 8905', status: 'active', plan: 'Premium', joinDate: '2023-08-12' },
    { id: 6, name: 'Emma Wilson', email: 'emma@example.com', phone: '+1 234 567 8906', status: 'inactive', plan: 'Basic', joinDate: '2022-11-22' },
  ],

  // Attendance State
  attendance: [
    { id: 1, memberId: 1, memberName: 'Sarah Johnson', checkInTime: '06:00 AM', checkOutTime: '07:30 AM', date: new Date().toISOString().split('T')[0], status: 'checked-out' },
    { id: 2, memberId: 2, memberName: 'John Doe', checkInTime: '07:15 AM', checkOutTime: null, date: new Date().toISOString().split('T')[0], status: 'checked-in' },
    { id: 3, memberId: 3, memberName: 'Maria Cruz', checkInTime: null, checkOutTime: null, date: new Date().toISOString().split('T')[0], status: 'absent' },
  ],

  // Dashboard Stats
  stats: {
    totalMembers: 1248,
    activeSubscriptions: 842,
    inactiveMembers: 406,
    checkInsToday: 2156,
    attendanceRate: 72,
    monthlyRevenue: 24580,
  },

  // UI State
  isLoading: false,
  error: null,
  selectedMemberId: null,

  // Member Actions
  addMember: (member) => set((state) => ({
    members: [...state.members, { ...member, id: Math.max(...state.members.map(m => m.id), 0) + 1 }],
    stats: { ...state.stats, totalMembers: state.stats.totalMembers + 1 }
  })),

  updateMember: (id, updatedMember) => set((state) => ({
    members: state.members.map(m => m.id === id ? { ...m, ...updatedMember } : m)
  })),

  deleteMember: (id) => set((state) => ({
    members: state.members.filter(m => m.id !== id),
    stats: { ...state.stats, totalMembers: state.stats.totalMembers - 1 }
  })),

  getMemberById: (id) => {
    return useGymStore.getState().members.find(m => m.id === id);
  },

  // Attendance Actions
  checkInMember: (memberId, memberName) => set((state) => ({
    attendance: [...state.attendance, {
      id: Math.max(...state.attendance.map(a => a.id), 0) + 1,
      memberId,
      memberName,
      checkInTime: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }),
      checkOutTime: null,
      date: new Date().toISOString().split('T')[0],
      status: 'checked-in'
    }],
    stats: { ...state.stats, checkInsToday: state.stats.checkInsToday + 1 }
  })),

  checkOutMember: (attendanceId) => set((state) => ({
    attendance: state.attendance.map(a => a.id === attendanceId ? {
      ...a,
      checkOutTime: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }),
      status: 'checked-out'
    } : a)
  })),

  // UI State Actions
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
  setSelectedMember: (memberId) => set({ selectedMemberId: memberId }),

  // Fetch Methods (simulated - would call API in real app)
  fetchMembers: async () => {
    set({ isLoading: true, error: null });
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      set({ isLoading: false });
      console.log('Members fetched successfully');
    } catch (error) {
      set({ error: error.message, isLoading: false });
    }
  },

  fetchAttendance: async () => {
    set({ isLoading: true, error: null });
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      set({ isLoading: false });
      console.log('Attendance fetched successfully');
    } catch (error) {
      set({ error: error.message, isLoading: false });
    }
  },

  // Reset store
  resetStore: () => set({
    isLoading: false,
    error: null,
    selectedMemberId: null,
  })
}));

export default useGymStore;
