# StackPlus PeopleOS - UI Screen Map (50+ Screens)

This map defines the interface structure, views, and routing for both the **Web Application (React)** and **Mobile Application (React Native)**. It covers the 4 user roles: Super Admin, HR Manager, Manager, and Employee.

---

## 1. SHARED AUTHENTICATION & ONBOARDING (WEB & MOBILE)

### 1.1 Web Auth Screens
1. **`AUTH-01` Login Page**: Secure workspace login (email/password) with "Forgot password" link and remember-me option.
2. **`AUTH-02` Two-Factor Authentication (2FA)**: OTP entry page via email/auth app.
3. **`AUTH-03` Forgot Password Request**: Input email to receive recovery instructions.
4. **`AUTH-04` Reset Password**: Secure form to enter and confirm new password.
5. **`AUTH-05` Company Signup (SaaS Admin)**: Create workspace, select plan, and configure subdomain (slug).
6. **`AUTH-06` Tenant Selection**: If a user is linked to multiple companies, show a selection grid.

### 1.2 Mobile Auth Screens
7. **`M-AUTH-01` Landing / Splash Screen**: Animated brand entry.
8. **`M-AUTH-02` Login Screen**: Email/password fields with FaceID / Biometric unlock toggle.
9. **`M-AUTH-03` Forgot Password Form**: Request reset link in-app.
10. **`M-AUTH-04` Biometric Enrollment Prompt**: On first login, prompt user to register face/fingerprint credentials.

---

## 2. SYSTEM ADMINISTRATION & CONFIG (SUPER ADMIN ONLY)

### 2.1 Company & Billing
11. **`SAD-01` Global Tenant List**: Overview of all companies, limits, and statuses.
12. **`SAD-02` Tenant Detail / Management**: View limits, override usage, suspend/activate companies.
13. **`SAD-03` Subscription & Billing Settings**: Configure global pricing tiers and billing cycles.

### 2.2 System Configuration
14. **`SAD-04` Master Permissions List**: Define granular permission keys mapping to DB entities.
15. **`SAD-05` System Health Dashboard**: View CPU/DB load, server response times, and third-party API limits (e.g. Firebase, OpenAI).
16. **`SAD-06` Global Audit Logs**: Search logs across all tenants for security events.

---

## 3. CORE WEB MODULES (HR MANAGER & MANAGER & EMPLOYEE)

### 3.1 Dashboards
17. **`DSH-01` HR Executive Dashboard**: Consolidated view of active workforce, monthly attendance trends, pending leaves, meeting status, and AI productivity insights.
18. **`DSH-02` Team Manager Dashboard**: Team check-in stats, leaves, team calendars, and task performance indicators.
19. **`DSH-03` Employee Portal Home**: Individual check-in widget, personal calendar, leave balances, notification feed, and floating AI Assistant button.

### 3.2 Employee Management Module
20. **`EMP-01` Employee Directory**: Searchable list of employees with filters (department, status, location).
21. **`EMP-02` Org Chart**: Interactive tree visualization of reporting lines.
22. **`EMP-03` Profile Overview**: Summary of contact info, employment details, and timeline.
23. **`EMP-04` Profile Edit (HR)**: Modify contract, department, manager, salary, and system role.
24. **`EMP-05` Profile Edit (Employee)**: Update personal details, family data, emergency contact.
25. **`EMP-06` Document Repository**: Access to employment contracts, IDs, and tax documents.
26. **`EMP-07` Timeline History**: Logs showing promotions, department transfers, and manager changes.

### 3.3 Attendance Management Module
27. **`ATT-01` Workforce Attendance Board**: Live daily dashboard showing who is present, late, WFH, on leave, or absent.
28. **`ATT-02` Attendance Logs**: Table view of check-in/out timestamps, GPS details, and liveness scores.
29. **`ATT-03` Shift Planner**: Calendar to configure standard working shifts (9-to-5, night shift, etc.).
30. **`ATT-04` Working Schedules**: Assign schedules to individuals or departments.
31. **`ATT-05` Personal Attendance History**: Calendar showing status per day, late durations, and overtime.

### 3.4 Leave Management Module
32. **`LEV-01` Leave Hub (HR)**: Table showing pending, approved, and rejected leave requests with filters.
33. **`LEV-02` Request Leave Form**: Form to select leave type, dates, add reason, and upload attachments.
34. **`LEV-03` Leave Approval Panel**: Inline review sheet for Managers to accept/reject requests.
35. **`LEV-04` Leave Types & Allocations**: Set annual quotas for Sick, Annual, Maternity leaves.
36. **`LEV-05` Leave Calendar**: Team-wide timeline showing overlapping leave requests.

### 3.5 Meetings Module
37. **`MTG-01` Meeting Scheduler**: Interface to book meeting, assign participants, select time, and integrate Google Meet.
38. **`MTG-02` Meetings List**: Weekly calendar/list view of upcoming meetings.
39. **`MTG-03` Meeting Workspace**: Real-time view for notes, agendas, assignees, and AI summary trigger.

### 3.6 Notification Center
40. **`NTF-01` Web Notification Feed**: In-app notifications categorized by type (Attendance, System, Leave, Meetings).
41. **`NTF-02` Notification Configurations**: Toggle settings for email alerts and push alerts.

### 3.7 AI Workspace & Knowledge Base
42. **`AI-01` AI Conversational Interface**: Split-pane workspace where users chat with the PeopleOS Assistant (Natural language queries).
43. **`AI-02` HR Policy Knowledge Base**: HR Admins upload employee handbooks, SOPs, and company policies.
44. **`AI-03` Knowledge Chunk Inspector**: View extracted passages and search semantic text index.

### 3.8 Company & Personal Settings
45. **`SET-01` Company Profile**: Change logo, company address, and branding.
46. **`SET-02` Office Locations**: Define latitude/longitude and radius (geofence) for GPS validation.
47. **`SET-03` Personal Preferences**: Language, theme preference (Dark/Light/System).

---

## 4. PHASE 2: MOBILE APPLICATION (REACT NATIVE)

### 4.1 Check-In & Core Workflows
48. **`M-ATT-01` Camera & Geofence Check-in**: Active screen with GPS validation map, camera preview frame for Face Recognition, and Liveness detection guide.
49. **`M-ATT-02` Offline Check-in Success**: Confirmation overlay when attendance is logged locally during offline states.
50. **`M-ATT-03` Check-in History Calendar**: Color-coded calendars showing check-in streaks and metrics.

### 4.2 Leave & Team
51. **`M-LEV-01` Request Leave Screen**: Mobile form to select leave type, pick date range via date spinner, and attach photos of medical certificate.
52. **`M-LEV-02` Request Status Tracker**: Vertical timeline showing approval workflow (HR approval pending, Manager approved, etc.).
53. **`M-LEV-03` Team Attendance Map**: Manager screen showing real-time GPS locations of field teams check-in.

### 4.3 AI & Utilities
54. **`M-AI-01` Floating AI Chatbot**: Full-screen conversation layout for voice and text commands (e.g. *"Show my attendance report"*).
55. **`M-EMP-01` Mobile Directory**: Simple employee roster with quick tap-to-call or tap-to-email integration.
56. **`M-NTF-01` Push Notification History**: Summary of received alerts and reminders.
