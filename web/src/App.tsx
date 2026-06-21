import { useState } from 'react';
import { 
  Users, 
  Clock, 
  Calendar, 
  Video, 
  MessageSquare, 
  Bell, 
  Sparkles, 
  TrendingUp, 
  CheckCircle2, 
  XCircle, 
  MapPin, 
  Camera, 
  UserCheck,
  Send,
  Building,
  Menu
} from 'lucide-react';

interface Employee {
  id: string;
  name: string;
  role: string;
  department: string;
  status: 'PRESENT' | 'LATE' | 'ABSENT' | 'LEAVE' | 'WFH';
  time?: string;
  avatar: string;
}

interface LeaveRequest {
  id: string;
  employeeName: string;
  type: string;
  duration: string;
  reason: string;
  avatar: string;
}

export default function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'employees' | 'attendance' | 'leaves' | 'meetings' | 'ai'>('dashboard');
  const [isCheckedIn, setIsCheckedIn] = useState(false);
  const [checkInTime, setCheckInTime] = useState<string | null>(null);
  const [gpsSimulated, setGpsSimulated] = useState(false);
  const [livenessTested, setLivenessTested] = useState(false);
  const [checkingProgress, setCheckingProgress] = useState(0);
  const [isChecking, setIsChecking] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Mock State Data
  const [employees, setEmployees] = useState<Employee[]>([
    { id: '1', name: 'Rian Pradana', role: 'Lead Developer', department: 'Technology', status: 'PRESENT', time: '08:45 AM', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80' },
    { id: '2', name: 'Sarah Amanda', role: 'UI/UX Designer', department: 'Product Design', status: 'LATE', time: '09:15 AM', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80' },
    { id: '3', name: 'Feri Irawan', role: 'Product Manager', department: 'Product Management', status: 'WFH', time: '08:58 AM', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80' },
    { id: '4', name: 'Dewi Lestari', role: 'HR specialist', department: 'Human Resources', status: 'PRESENT', time: '08:30 AM', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=100&q=80' },
    { id: '5', name: 'Andi Wijaya', role: 'QA Analyst', department: 'Technology', status: 'LEAVE', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80' }
  ]);

  const [leaveRequests, setLeaveRequests] = useState<LeaveRequest[]>([
    { id: 'l1', employeeName: 'Andi Wijaya', type: 'Annual Leave', duration: 'Jun 8 - Jun 10 (3 days)', reason: 'Family trip to Bali', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80' },
    { id: 'l2', employeeName: 'Sarah Amanda', type: 'Sick Leave', duration: 'Jun 12 (1 day)', reason: 'Dental appointment surgery', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80' }
  ]);

  const [meetings] = useState([
    { id: 'm1', title: 'Workforce OS Sprint Planning', time: '02:00 PM', duration: '45 mins', room: 'Meeting Room 3A (Vite Room)', participants: 6 },
    { id: 'm2', title: 'AI Assistant Roadmap Sync', time: '04:30 PM', duration: '30 mins', room: 'Google Meet link', participants: 4 }
  ]);

  // AI Assistant Mock Chat State
  const [chatMessages, setChatMessages] = useState<Array<{role: 'user' | 'assistant', content: string}>>([
    { role: 'assistant', content: 'Hi! I am StackPlus PeopleOS AI Assistant. How can I help you manage the workforce today?' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [aiTyping, setAiTyping] = useState(false);

  const quickQueries = [
    "Who is on leave today?",
    "Show workforce attendance stats.",
    "Summarize modern HR policies."
  ];

  // Actions
  const handleCheckIn = () => {
    if (!gpsSimulated || !livenessTested) {
      alert("Please simulate GPS Lock and Liveness Check first!");
      return;
    }
    setIsChecking(true);
    let current = 0;
    const interval = setInterval(() => {
      current += 10;
      setCheckingProgress(current);
      if (current >= 100) {
        clearInterval(interval);
        setIsCheckedIn(true);
        setIsChecking(false);
        setCheckingProgress(0);
        const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        setCheckInTime(timeStr);
        // Add user to employees list for today
        setEmployees(prev => [
          { id: 'user', name: 'Admin User (You)', role: 'HR Director', department: 'Human Resources', status: 'PRESENT', time: timeStr, avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=100&q=80' },
          ...prev
        ]);
      }
    }, 150);
  };

  const handleLeaveApproval = (id: string, action: 'APPROVE' | 'REJECT') => {
    if (action === 'APPROVE') {
      const request = leaveRequests.find(r => r.id === id);
      if (request) {
        // Find employee in status and set to leave
        setEmployees(prev => prev.map(e => e.name === request.employeeName ? { ...e, status: 'LEAVE' } : e));
      }
    }
    setLeaveRequests(prev => prev.filter(r => r.id !== id));
  };

  const sendAiMessage = (text: string) => {
    if (!text.trim()) return;
    setChatMessages(prev => [...prev, { role: 'user', content: text }]);
    setInputValue('');
    setAiTyping(true);

    setTimeout(() => {
      let reply = "I'm sorry, I cannot process that request right now.";
      const query = text.toLowerCase();
      if (query.includes("leave") || query.includes("on leave")) {
        const leaveNames = employees.filter(e => e.status === 'LEAVE').map(e => e.name);
        const leaveMsg = leaveNames.length > 0 
          ? `Currently, ${leaveMsgFormater(leaveNames)} on leave today.` 
          : "No one is on leave today.";
        reply = `${leaveMsg} Active requests pending: ${leaveRequests.length} (Andi Wijaya, Sarah Amanda).`;
      } else if (query.includes("attendance") || query.includes("status")) {
        const presentCount = employees.filter(e => e.status === 'PRESENT' || e.status === 'LATE' || e.status === 'WFH').length;
        reply = `Today's attendance stats:\n- Present/Active: ${presentCount}\n- Absent: 0\n- On Leave: ${employees.filter(e => e.status === 'LEAVE').length}\nAttendance rate is at 95.8% today.`;
      } else if (query.includes("policy") || query.includes("handbook")) {
        reply = `Based on the uploaded SOP (StackPlus Handbook v1.2):\n1. Work hours: Flexible with core hours 10:00 AM - 04:00 PM.\n2. Geofence Check-in: Required within 200m geofence.\n3. Sick Leaves require doctor documentation uploaded within 24 hours.`;
      } else {
        reply = `I parsed your command: "${text}". Here is the intelligence dashboard overview. Let me know if you would like me to compile the Excel sheet.`;
      }
      setChatMessages(prev => [...prev, { role: 'assistant', content: reply }]);
      setAiTyping(false);
    }, 1200);
  };

  const leaveMsgFormater = (names: string[]) => {
    if (names.length === 1) return names[0];
    if (names.length === 2) return `${names[0]} and ${names[1]}`;
    return `${names.slice(0, -1).join(', ')}, and ${names[names.length - 1]}`;
  };

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans antialiased text-slate-800">
      {/* SIDEBAR */}
      <aside className={`bg-slate-900 text-slate-300 w-64 min-h-screen flex flex-col transition-all duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0 md:w-20'}`}>
        {/* LOGO */}
        <div className="p-6 border-b border-slate-800 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <Sparkles className="w-5 h-5 text-white animate-pulse" />
          </div>
          {sidebarOpen && (
            <div>
              <span className="font-heading font-bold text-white text-lg tracking-tight block">StackPlus</span>
              <span className="text-[10px] text-slate-400 font-semibold tracking-widest uppercase">PeopleOS v1.0</span>
            </div>
          )}
        </div>

        {/* NAVIGATION LINKS */}
        <nav className="flex-1 px-4 py-6 space-y-1">
          <button 
            onClick={() => setActiveTab('dashboard')} 
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'dashboard' ? 'bg-indigo-600 text-white font-medium shadow-md shadow-indigo-600/10' : 'hover:bg-slate-800 hover:text-white'}`}
          >
            <Building className="w-5 h-5" />
            {sidebarOpen && <span>Overview</span>}
          </button>
          <button 
            onClick={() => setActiveTab('employees')} 
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'employees' ? 'bg-indigo-600 text-white font-medium shadow-md shadow-indigo-600/10' : 'hover:bg-slate-800 hover:text-white'}`}
          >
            <Users className="w-5 h-5" />
            {sidebarOpen && <span>Employees</span>}
          </button>
          <button 
            onClick={() => setActiveTab('attendance')} 
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'attendance' ? 'bg-indigo-600 text-white font-medium shadow-md shadow-indigo-600/10' : 'hover:bg-slate-800 hover:text-white'}`}
          >
            <Clock className="w-5 h-5" />
            {sidebarOpen && <span>Attendance</span>}
          </button>
          <button 
            onClick={() => setActiveTab('leaves')} 
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'leaves' ? 'bg-indigo-600 text-white font-medium shadow-md shadow-indigo-600/10' : 'hover:bg-slate-800 hover:text-white'}`}
          >
            <Calendar className="w-5 h-5" />
            {sidebarOpen && (
              <div className="flex justify-between items-center w-full">
                <span>Leaves</span>
                {leaveRequests.length > 0 && (
                  <span className="bg-rose-500 text-white text-xs px-2 py-0.5 rounded-full font-bold">{leaveRequests.length}</span>
                )}
              </div>
            )}
          </button>
          <button 
            onClick={() => setActiveTab('meetings')} 
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'meetings' ? 'bg-indigo-600 text-white font-medium shadow-md shadow-indigo-600/10' : 'hover:bg-slate-800 hover:text-white'}`}
          >
            <Video className="w-5 h-5" />
            {sidebarOpen && <span>Meetings</span>}
          </button>
          <button 
            onClick={() => setActiveTab('ai')} 
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'ai' ? 'bg-indigo-600 text-white font-medium shadow-md shadow-indigo-600/10' : 'hover:bg-slate-800 hover:text-white font-semibold text-indigo-400'}`}
          >
            <MessageSquare className="w-5 h-5 text-indigo-400" />
            {sidebarOpen && <span className="text-indigo-400">PeopleOS AI</span>}
          </button>
        </nav>

        {/* BOTTOM USER PANEL */}
        <div className="p-4 border-t border-slate-800 flex items-center gap-3">
          <img 
            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=100&q=80" 
            alt="User Profile" 
            className="w-10 h-10 rounded-full object-cover border border-slate-700" 
          />
          {sidebarOpen && (
            <div className="flex-1 overflow-hidden">
              <span className="block text-sm font-semibold text-white truncate">Michael Budic</span>
              <span className="block text-xs text-slate-500 truncate">HR Director</span>
            </div>
          )}
        </div>
      </aside>

      {/* MAIN CONTAINER */}
      <div className="flex-1 flex flex-col min-h-screen overflow-x-hidden">
        {/* HEADER */}
        <header className="bg-white border-b border-slate-200 h-16 px-8 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 md:block">
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="font-heading font-bold text-slate-900 text-xl capitalize">{activeTab} Hub</h1>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 relative">
              <Bell className="w-5 h-5" />
              <span className="w-2 h-2 rounded-full bg-rose-500 absolute top-1.5 right-1.5"></span>
            </button>
            <div className="w-px h-6 bg-slate-200"></div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold px-2 py-1 rounded bg-indigo-50 text-indigo-600 uppercase border border-indigo-100">StackPlus Studio</span>
            </div>
          </div>
        </header>

        {/* PAGE CONTENT */}
        <main className="flex-1 p-8 overflow-y-auto max-w-7xl w-full mx-auto">
          {/* ========================================================
              DASHBOARD HUB
             ======================================================== */}
          {activeTab === 'dashboard' && (
            <div className="space-y-8">
              {/* METRIC GRID */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex justify-between items-start">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block mb-1">Active Workforce</span>
                    <span className="text-3xl font-heading font-bold text-slate-900 block">{employees.length}</span>
                    <span className="flex items-center gap-1 text-xs text-emerald-600 mt-2 font-medium">
                      <TrendingUp className="w-3.5 h-3.5" /> +12% this month
                    </span>
                  </div>
                  <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
                    <Users className="w-6 h-6" />
                  </div>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex justify-between items-start">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block mb-1">Attendance Rate</span>
                    <span className="text-3xl font-heading font-bold text-slate-900 block">96.4%</span>
                    <span className="flex items-center gap-1 text-xs text-emerald-600 mt-2 font-medium">
                      <TrendingUp className="w-3.5 h-3.5" /> +1.2% vs average
                    </span>
                  </div>
                  <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
                    <Clock className="w-6 h-6" />
                  </div>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex justify-between items-start">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block mb-1">Leaves Pending</span>
                    <span className="text-3xl font-heading font-bold text-slate-900 block">{leaveRequests.length}</span>
                    <span className="flex items-center gap-1 text-xs text-indigo-600 mt-2 font-medium">
                      Requires manager review
                    </span>
                  </div>
                  <div className="p-3 bg-rose-50 text-rose-600 rounded-xl">
                    <Calendar className="w-6 h-6" />
                  </div>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex justify-between items-start">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block mb-1">Scheduled Meetings</span>
                    <span className="text-3xl font-heading font-bold text-slate-900 block">{meetings.length}</span>
                    <span className="flex items-center gap-1 text-xs text-slate-500 mt-2 font-medium">
                      Today's calendars
                    </span>
                  </div>
                  <div className="p-3 bg-amber-50 text-amber-600 rounded-xl">
                    <Video className="w-6 h-6" />
                  </div>
                </div>
              </div>

              {/* PRIMARY CONTENT SPLIT */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* ATTENDANCE WORKSPACE */}
                <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm lg:col-span-2">
                  <h3 className="font-heading font-bold text-lg text-slate-900 mb-6">Workforce Today</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="border-b border-slate-100 text-xs font-semibold uppercase text-slate-400">
                          <th className="pb-3">Employee</th>
                          <th className="pb-3">Department</th>
                          <th className="pb-3">Status</th>
                          <th className="pb-3">Time</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-50">
                        {employees.map((emp) => (
                          <tr key={emp.id} className="hover:bg-slate-50/50">
                            <td className="py-3.5 flex items-center gap-3">
                              <img src={emp.avatar} alt={emp.name} className="w-9 h-9 rounded-full object-cover" />
                              <div>
                                <span className="block font-medium text-slate-900 text-sm">{emp.name}</span>
                                <span className="block text-xs text-slate-400">{emp.role}</span>
                              </div>
                            </td>
                            <td className="py-3.5 text-sm text-slate-600">{emp.department}</td>
                            <td className="py-3.5">
                              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                emp.status === 'PRESENT' ? 'bg-emerald-50 text-emerald-700' :
                                emp.status === 'LATE' ? 'bg-amber-50 text-amber-700' :
                                emp.status === 'WFH' ? 'bg-indigo-50 text-indigo-700' :
                                emp.status === 'LEAVE' ? 'bg-rose-50 text-rose-700' : 'bg-slate-100 text-slate-700'
                              }`}>
                                {emp.status}
                              </span>
                            </td>
                            <td className="py-3.5 text-xs text-slate-500 font-medium">{emp.time || '-'}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* SIMULATED MOBILE CHECK-IN GEOFENCE */}
                <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-6">
                  <div className="flex justify-between items-center">
                    <h3 className="font-heading font-bold text-lg text-slate-900">GPS Check-In Scanner</h3>
                    <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-bold uppercase tracking-wider">Mobile Demo</span>
                  </div>

                  {/* VIRTUAL SCREEN CONTAINER */}
                  <div className="bg-slate-900 text-white p-4 rounded-xl border border-slate-800 space-y-4 shadow-inner">
                    <div className="h-40 bg-slate-950 rounded-lg relative overflow-hidden flex flex-col justify-center items-center">
                      {/* Simulating Map / Camera preview */}
                      {!gpsSimulated ? (
                        <div className="text-center p-4">
                          <MapPin className="w-8 h-8 text-indigo-400 mx-auto animate-bounce mb-2" />
                          <span className="text-xs text-slate-400 block">Acquiring satellite coordinate lock...</span>
                          <button onClick={() => setGpsSimulated(true)} className="mt-3 text-xs bg-indigo-600 hover:bg-indigo-700 px-3 py-1.5 rounded-lg text-white font-medium transition-all">
                            Simulate GPS Lock
                          </button>
                        </div>
                      ) : !livenessTested ? (
                        <div className="text-center p-4">
                          <Camera className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                          <span className="text-xs text-slate-400 block">Biometric scan check. Keep face in center.</span>
                          <button onClick={() => setLivenessTested(true)} className="mt-3 text-xs bg-purple-600 hover:bg-purple-700 px-3 py-1.5 rounded-lg text-white font-medium transition-all">
                            Verify Facial Liveness
                          </button>
                        </div>
                      ) : isChecking ? (
                        <div className="text-center w-full px-6">
                          <div className="w-full bg-slate-800 h-1 rounded-full overflow-hidden mb-2">
                            <div className="bg-gradient-to-r from-indigo-500 to-purple-500 h-full transition-all duration-150" style={{ width: `${checkingProgress}%` }}></div>
                          </div>
                          <span className="text-xs text-slate-400">Matching face profile: {checkingProgress}%</span>
                        </div>
                      ) : isCheckedIn ? (
                        <div className="text-center p-4">
                          <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto mb-2" />
                          <span className="text-sm font-semibold block text-white">Checked In Successfully</span>
                          <span className="text-xs text-slate-400">Timestamp: {checkInTime}</span>
                        </div>
                      ) : (
                        <div className="text-center p-4">
                          <UserCheck className="w-10 h-10 text-indigo-400 mx-auto mb-2" />
                          <span className="text-xs text-slate-300 block">Bio-Lock confirmed. Ready.</span>
                          <button onClick={handleCheckIn} className="mt-3 text-xs bg-emerald-600 hover:bg-emerald-700 px-4 py-2 rounded-lg text-white font-bold transition-all">
                            Submit Check-In
                          </button>
                        </div>
                      )}
                    </div>

                    <div className="text-xs space-y-2 text-slate-400">
                      <div className="flex justify-between">
                        <span>Geofence radius:</span>
                        <span className={gpsSimulated ? "text-emerald-400" : "text-slate-500"}>
                          {gpsSimulated ? "✓ HQ Geofence matched (120m)" : "Waiting..."}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Facial Recognition:</span>
                        <span className={livenessTested ? "text-emerald-400" : "text-slate-500"}>
                          {livenessTested ? "✓ Liveness verified" : "Waiting..."}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* SECONDARY ROW */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* LEAVE APPROVAL REQUESTS */}
                <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4 lg:col-span-2">
                  <h3 className="font-heading font-bold text-lg text-slate-900">Pending Leave Requests</h3>
                  {leaveRequests.length === 0 ? (
                    <p className="text-sm text-slate-400 italic">No pending leave requests left to approve.</p>
                  ) : (
                    <div className="space-y-4">
                      {leaveRequests.map(req => (
                        <div key={req.id} className="p-4 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <img src={req.avatar} alt={req.employeeName} className="w-10 h-10 rounded-full object-cover" />
                            <div>
                              <span className="block font-semibold text-slate-900 text-sm">{req.employeeName}</span>
                              <span className="block text-xs text-slate-500">{req.type} • {req.duration}</span>
                              <span className="block text-xs text-indigo-600 italic mt-0.5">"{req.reason}"</span>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <button onClick={() => handleLeaveApproval(req.id, 'APPROVE')} className="p-1.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg transition-all" title="Approve">
                              <CheckCircle2 className="w-4 h-4" />
                            </button>
                            <button onClick={() => handleLeaveApproval(req.id, 'REJECT')} className="p-1.5 bg-rose-500 hover:bg-rose-600 text-white rounded-lg transition-all" title="Reject">
                              <XCircle className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* MEETING SLOTS */}
                <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
                  <h3 className="font-heading font-bold text-lg text-slate-900">Today's Meetings</h3>
                  <div className="space-y-3">
                    {meetings.map(meeting => (
                      <div key={meeting.id} className="p-3.5 bg-slate-50 border border-slate-100 rounded-xl flex items-start justify-between">
                        <div>
                          <span className="block text-sm font-semibold text-slate-900">{meeting.title}</span>
                          <span className="block text-xs text-slate-500 mt-1">{meeting.time} ({meeting.duration})</span>
                          <span className="block text-xs text-slate-400 mt-0.5">{meeting.room}</span>
                        </div>
                        <span className="text-[10px] bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded font-bold uppercase">{meeting.participants} Joined</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================
              EMPLOYEES LIST
             ======================================================== */}
          {activeTab === 'employees' && (
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
              <h3 className="font-heading font-bold text-lg text-slate-900 mb-6">Workforce Directory</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {employees.map(emp => (
                  <div key={emp.id} className="border border-slate-100 rounded-xl p-4 flex gap-4 hover:shadow-md transition-all bg-slate-50/50">
                    <img src={emp.avatar} alt={emp.name} className="w-12 h-12 rounded-full object-cover" />
                    <div>
                      <span className="block text-sm font-semibold text-slate-900">{emp.name}</span>
                      <span className="block text-xs text-slate-500 mb-1">{emp.role}</span>
                      <span className="block text-xs text-slate-400 font-medium">{emp.department}</span>
                      <span className="inline-block mt-2 text-[10px] px-2 py-0.5 rounded-full font-bold bg-slate-100 text-slate-600 uppercase">
                        {emp.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ========================================================
              ATTENDANCE HUB
             ======================================================== */}
          {activeTab === 'attendance' && (
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
              <h3 className="font-heading font-bold text-lg text-slate-900 mb-6">Attendance Logs</h3>
              <div className="space-y-4">
                {employees.filter(e => e.time).map(emp => (
                  <div key={emp.id} className="p-4 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between text-sm">
                    <div className="flex items-center gap-3">
                      <img src={emp.avatar} alt={emp.name} className="w-9 h-9 rounded-full object-cover" />
                      <div>
                        <span className="block font-semibold text-slate-900">{emp.name}</span>
                        <span className="block text-xs text-slate-400">Scan Location: HQ Office Geofence</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="block font-medium text-slate-900">{emp.time}</span>
                      <span className="text-xs text-emerald-500 font-medium">Liveness verified: 100%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ========================================================
              LEAVES HUB
             ======================================================== */}
          {activeTab === 'leaves' && (
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
              <h3 className="font-heading font-bold text-lg text-slate-900 mb-6">Leave Calendar & Quotas</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 text-center">
                  <span className="block text-xs text-slate-400 uppercase font-semibold mb-1">Annual Balance</span>
                  <span className="text-3xl font-heading font-bold text-slate-900">12 / 14</span>
                  <span className="block text-xs text-slate-400 mt-1">Days remaining</span>
                </div>
                <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 text-center">
                  <span className="block text-xs text-slate-400 uppercase font-semibold mb-1">Sick Quota</span>
                  <span className="text-3xl font-heading font-bold text-slate-900">5 / 5</span>
                  <span className="block text-xs text-slate-400 mt-1">Days remaining</span>
                </div>
                <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 text-center">
                  <span className="block text-xs text-slate-400 uppercase font-semibold mb-1">Maternity Balance</span>
                  <span className="text-3xl font-heading font-bold text-slate-900">90 / 90</span>
                  <span className="block text-xs text-slate-400 mt-1">Days remaining</span>
                </div>
              </div>
              <h4 className="font-heading font-bold text-sm text-slate-500 uppercase mb-4">Pending Approval Submissions</h4>
              {leaveRequests.length === 0 ? (
                <p className="text-slate-400 italic text-sm">No leave requests pending.</p>
              ) : (
                <div className="space-y-4">
                  {leaveRequests.map(req => (
                    <div key={req.id} className="p-4 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between">
                      <div>
                        <span className="block font-semibold text-slate-900">{req.employeeName}</span>
                        <span className="block text-xs text-slate-500 mt-1">{req.type} • {req.duration}</span>
                        <span className="block text-xs text-slate-400 italic mt-0.5">"{req.reason}"</span>
                      </div>
                      <div className="flex gap-2">
                        <button onClick={() => handleLeaveApproval(req.id, 'APPROVE')} className="bg-emerald-500 hover:bg-emerald-600 text-white px-3 py-1.5 rounded-lg text-xs font-semibold transition-all">
                          Approve
                        </button>
                        <button onClick={() => handleLeaveApproval(req.id, 'REJECT')} className="bg-rose-500 hover:bg-rose-600 text-white px-3 py-1.5 rounded-lg text-xs font-semibold transition-all">
                          Reject
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ========================================================
              MEETINGS HUB
             ======================================================== */}
          {activeTab === 'meetings' && (
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-6">
              <h3 className="font-heading font-bold text-lg text-slate-900">Schedules & AI Integrations</h3>
              <div className="space-y-4">
                {meetings.map(m => (
                  <div key={m.id} className="p-4 border border-slate-100 rounded-xl bg-slate-50 flex justify-between items-start">
                    <div>
                      <span className="block font-bold text-slate-900">{m.title}</span>
                      <span className="block text-xs text-slate-500 mt-1">{m.time} ({m.duration})</span>
                      <span className="block text-xs text-slate-400 mt-0.5">{m.room}</span>
                    </div>
                    <button className="text-xs bg-indigo-50 border border-indigo-100 text-indigo-600 px-3 py-1.5 rounded-lg font-semibold hover:bg-indigo-100 transition-all">
                      Generate AI Summary
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ========================================================
              AI CHAT HUB
             ======================================================== */}
          {activeTab === 'ai' && (
            <div className="bg-white border border-slate-200 rounded-2xl shadow-sm h-[600px] flex flex-col overflow-hidden">
              {/* CHAT HEADER */}
              <div className="bg-slate-900 text-white px-6 py-4 flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-indigo-500 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <div>
                  <span className="block font-heading font-bold text-sm">PeopleOS AI HR Assistant</span>
                  <span className="block text-[10px] text-slate-400">Enterprise Knowledge Base Connected</span>
                </div>
              </div>

              {/* MESSAGES LIST */}
              <div className="flex-1 p-6 overflow-y-auto space-y-4 bg-slate-50">
                {chatMessages.map((msg, index) => (
                  <div key={index} className={`flex items-start gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    {msg.role === 'assistant' && (
                      <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center shrink-0 border border-indigo-200">
                        <Sparkles className="w-4 h-4 text-indigo-600" />
                      </div>
                    )}
                    <div className={`p-4 rounded-2xl max-w-lg text-sm border whitespace-pre-line ${
                      msg.role === 'user' 
                        ? 'bg-indigo-600 text-white border-indigo-700 rounded-tr-none' 
                        : 'bg-white text-slate-800 border-slate-200 rounded-tl-none shadow-sm'
                    }`}>
                      {msg.content}
                    </div>
                  </div>
                ))}
                {aiTyping && (
                  <div className="flex items-start gap-3 justify-start">
                    <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center shrink-0">
                      <Sparkles className="w-4 h-4 text-indigo-600 animate-spin" />
                    </div>
                    <div className="p-4 rounded-2xl bg-white text-slate-400 border border-slate-200 text-xs italic">
                      AI is typing...
                    </div>
                  </div>
                )}
              </div>

              {/* QUICK PROMPTS */}
              <div className="px-6 py-3 border-t border-slate-100 flex flex-wrap gap-2 bg-slate-50/50">
                {quickQueries.map((q, i) => (
                  <button 
                    key={i} 
                    onClick={() => sendAiMessage(q)}
                    className="text-xs bg-white border border-slate-200 text-indigo-600 px-3 py-1.5 rounded-full hover:border-indigo-300 transition-all font-medium hover:bg-slate-50"
                  >
                    {q}
                  </button>
                ))}
              </div>

              {/* INPUT BAR */}
              <div className="p-4 border-t border-slate-200 flex items-center gap-3 bg-white">
                <input 
                  type="text" 
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && sendAiMessage(inputValue)}
                  placeholder="Ask a question about employees, attendance, or HR policy..." 
                  className="flex-1 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                />
                <button onClick={() => sendAiMessage(inputValue)} className="p-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl transition-all shadow-md shadow-indigo-600/10">
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
