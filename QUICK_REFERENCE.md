# Quick Reference - React Framework Setup

## 🔧 What's Running Right Now?
- **App**: http://localhost:3003
- **Packages**: Axios + Zustand + React Router v7
- **Architecture**: Professional, scalable, production-ready

---

## 📦 Core Components

### Error Boundary
```javascript
import ErrorBoundary from "./components/ErrorBoundary";

<ErrorBoundary>
  <App />
</ErrorBoundary>
```

### Zustand Store
```javascript
import { useGymStore } from "./store/gymStore";

const members = useGymStore((state) => state.members);
const addMember = useGymStore((state) => state.addMember);
const isLoading = useGymStore((state) => state.isLoading);
```

### Axios API Service
```javascript
import API from "./services/apiService";

// Usage
const members = await API.members.getAll();
const member = await API.members.getById(1);
await API.members.create(newMember);
```

---

## 🎯 Store Actions

### Members
```javascript
useGymStore((state) => state.addMember(member))
useGymStore((state) => state.updateMember(id, data))
useGymStore((state) => state.deleteMember(id))
useGymStore((state) => state.getMemberById(id))
useGymStore((state) => state.fetchMembers())
```

### Attendance
```javascript
useGymStore((state) => state.checkInMember(memberId, name))
useGymStore((state) => state.checkOutMember(attendanceId))
useGymStore((state) => state.fetchAttendance())
```

### UI State
```javascript
useGymStore((state) => state.setLoading(true/false))
useGymStore((state) => state.setError(message))
useGymStore((state) => state.setSelectedMember(id))
```

---

## 🌍 Environment Variables

```env
REACT_APP_API_BASE_URL=http://localhost:5000/api
REACT_APP_API_TIMEOUT=10000
REACT_APP_ENVIRONMENT=development
REACT_APP_DEBUG_MODE=false
```

Access in code:
```javascript
const url = process.env.REACT_APP_API_BASE_URL;
```

---

## 📋 API Endpoints Structure

```javascript
// Already configured, ready to use
API.members.getAll()
API.members.getById(id)
API.members.create(data)
API.members.update(id, data)
API.members.delete(id)
API.members.search(query)

API.attendance.getAll()
API.attendance.getByDate(date)
API.attendance.checkIn(memberId)
API.attendance.checkOut(attendanceId)
API.attendance.getStats()

API.dashboard.getStats()
API.dashboard.getRecentActivity()
API.dashboard.getRevenue()

API.auth.login(credentials)
API.auth.logout()
API.auth.refresh()
```

---

## 🚀 Common Patterns

### 1. Fetch Data on Component Load
```javascript
useEffect(() => {
  useGymStore.getState().fetchMembers();
}, []);
```

### 2. Handle Loading State
```javascript
const isLoading = useGymStore((state) => state.isLoading);
if (isLoading) return <Spinner />;
```

### 3. Handle Error State
```javascript
const error = useGymStore((state) => state.error);
if (error) return <ErrorMsg>{error}</ErrorMsg>;
```

### 4. Update and Optimistically Render
```javascript
addMember(newMember); // Store updates
// UI re-renders automatically
```

---

## 🔐 Request Interceptor (Auto)

✅ Adds auth token to headers
✅ Logs requests in debug mode
✅ Handles request errors

## 🔐 Response Interceptor (Auto)

✅ Transforms response data
✅ Logs responses in debug mode
✅ Handles 401 (auto logout)
✅ Handles all error types

---

## 📊 Store Structure

```javascript
{
  // Members
  members: [],
  addMember: (member) => {...},
  updateMember: (id, data) => {...},
  deleteMember: (id) => {...},
  
  // Attendance
  attendance: [],
  checkInMember: (memberId, name) => {...},
  checkOutMember: (attendanceId) => {...},
  
  // Stats
  stats: {
    totalMembers: 1248,
    activeSubscriptions: 842,
    inactiveMembers: 406,
    checkInsToday: 2156,
    attendanceRate: 72,
    monthlyRevenue: 24580
  },
  
  // UI State
  isLoading: false,
  error: null,
  selectedMemberId: null,
  
  // Fetch Methods
  fetchMembers: async () => {...},
  fetchAttendance: async () => {...},
}
```

---

## 🎨 Components Using Store

- **Dashboard.js** - Stats & metrics
- **Members.js** - Member management
- **Attendance.js** - Check-in system
- **ErrorBoundary.js** - Error handling
- **App.js** - Root with Error Boundary

---

## 📁 File Structure

```
src/
├── components/ErrorBoundary.js     ← Error handling
├── pages/
│   ├── Dashboard.js                 ← Connected to store
│   ├── Members.js                   ← Connected to store
│   └── Attendance.js                ← Connected to store
├── services/apiService.js           ← Axios + Interceptors
├── store/gymStore.js                ← Zustand store
├── App.js                           ← Root component
└── App.css                          ← Global styles
```

---

## 🧪 Testing State Changes

### In Browser Console
```javascript
// Get current state
const state = useGymStore.getState();
console.log(state.members);

// Manually update state
useGymStore.setState({ isLoading: true });

// Call actions
useGymStore.getState().addMember({ name: "John" });
```

---

## 🔄 Data Flow Diagram

```
User Action
    ↓
Component calls Store Action
    ↓
Store updates state
    ↓
All subscribed components re-render
    ↓
UI updates automatically
    ↓
(Optional) API call via Axios
    ↓
Response handled by interceptor
    ↓
Store updated with response
    ↓
UI updates again
```

---

## ⚠️ Common Mistakes to Avoid

❌ Don't: `const store = useGymStore();` (inefficient)
✅ Do: `const members = useGymStore((state) => state.members);` (optimized)

❌ Don't: Manually update state outside store
✅ Do: Call store actions to update state

❌ Don't: Forget error boundaries
✅ Do: Wrap app with ErrorBoundary

❌ Don't: Direct API calls everywhere
✅ Do: Use apiService for consistency

---

## 📚 Documentation

- **FRAMEWORK_GUIDE.md** - Detailed technical docs
- **SETUP_SUMMARY.md** - What was added
- **This file** - Quick reference

---

## 🎓 You Now Know

✅ Global state management (Zustand)
✅ Error handling (Error Boundary)
✅ API integration (Axios + Interceptors)
✅ Environment variables (.env)
✅ React best practices
✅ Professional architecture
✅ Production-ready patterns

---

## 🚀 Next: Connect Real API

1. Update `.env` with backend URL
2. Test API endpoints with Postman
3. Handle authentication
4. Deploy to production

**You're ready to build production applications!** 🎉
