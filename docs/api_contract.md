# StackPlus PeopleOS - API Contract Specification

This document details the complete REST API contract for **StackPlus PeopleOS**. All APIs return JSON payloads and enforce Role-Based Access Control (RBAC) via JSON Web Tokens (JWT).

---

## 1. AUTHENTICATION MODULE (`/api/v1/auth`)

| HTTP Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `POST` | `/auth/login` | Log in and receive access token (JWT) & refresh token | No |
| `POST` | `/auth/refresh` | Refresh an expired access token | No |
| `POST` | `/auth/logout` | Invalidate the refresh token and session | Yes |
| `POST` | `/auth/forgot-password` | Request password reset token | No |
| `POST` | `/auth/reset-password` | Reset password using token | No |
| `POST` | `/auth/verify-2fa` | Verify second-factor OTP token | No |
| `POST` | `/auth/register-tenant` | Sign up new company workspace | No |
| `GET` | `/auth/me` | Fetch active user's session profile | Yes |
| `POST` | `/auth/enable-2fa` | Enable two-factor authentication | Yes |
| `POST` | `/auth/disable-2fa` | Disable two-factor authentication | Yes |

### Example Contract: Login
- **Endpoint**: `POST /api/v1/auth/login`
- **Request Body**:
  ```json
  {
    "email": "user@company.com",
    "password": "SecurePassword123"
  }
  ```
- **Response (200 OK)**:
  ```json
  {
    "accessToken": "eyJhbGciOi...",
    "refreshToken": "eyJhbGciOi...",
    "user": {
      "id": "usr-123456",
      "email": "user@company.com",
      "role": "HR_MANAGER",
      "companyId": "comp-789"
    }
  }
  ```
- **Errors**: `400 Bad Request` (Invalid credentials), `403 Forbidden` (Suspended account).

---

## 2. COMPANIES & TENANCY MODULE (`/api/v1/companies`)

| HTTP Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `GET` | `/companies` | List all companies (Super Admin only) | Yes (S-Admin) |
| `POST` | `/companies` | Create a new company tenant | Yes (S-Admin) |
| `GET` | `/companies/:id` | Get details of a company | Yes |
| `PATCH` | `/companies/:id` | Update company settings/info | Yes (Admin) |
| `DELETE` | `/companies/:id` | Hard delete/archive company tenant | Yes (S-Admin) |
| `GET` | `/companies/slug/:slug` | Check if slug is available / resolve details | No |
| `PATCH` | `/companies/:id/limit` | Update employee limits | Yes (S-Admin) |
| `GET` | `/companies/:id/billing` | Get billing statistics | Yes (Admin) |

---

## 3. ROLES & PERMISSIONS MODULE (`/api/v1/roles`)

| HTTP Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `GET` | `/roles` | List roles in active tenant | Yes |
| `POST` | `/roles` | Create a new custom role | Yes (Admin) |
| `GET` | `/roles/:id` | Get role details | Yes |
| `PATCH` | `/roles/:id` | Update role name | Yes (Admin) |
| `DELETE` | `/roles/:id` | Delete custom role | Yes (Admin) |
| `GET` | `/permissions` | Fetch list of all system permissions | Yes |
| `POST` | `/roles/:id/permissions` | Bind permission set to a role | Yes (Admin) |
| `DELETE` | `/roles/:id/permissions` | Unbind permission from role | Yes (Admin) |

---

## 4. EMPLOYEE MANAGEMENT MODULE (`/api/v1/employees`)

| HTTP Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `GET` | `/employees` | List employee directory (with query params) | Yes |
| `POST` | `/employees` | Create employee profile (HR/Admin) | Yes (HR) |
| `GET` | `/employees/:id` | Retrieve employee profile details | Yes |
| `PATCH` | `/employees/:id` | Update employee record details | Yes (HR) |
| `DELETE` | `/employees/:id` | Resign/Terminate employee profile | Yes (HR) |
| `GET` | `/employees/:id/org-chart` | Get local reporting hierarchy nodes | Yes |
| `GET` | `/employees/:id/subordinates` | List managers subordinates | Yes |
| `GET` | `/employees/:id/documents` | Get list of documents | Yes |
| `POST` | `/employees/:id/documents` | Upload document file | Yes (HR/Self) |
| `DELETE` | `/employees/:id/documents/:docId` | Delete/invalidate document | Yes (HR/Self) |
| `GET` | `/employees/:id/face-profiles` | Check face profile vectors presence | Yes (HR) |
| `POST` | `/employees/:id/face-profiles` | Upload facial embedding JSON | Yes (HR/Self) |
| `DELETE` | `/employees/:id/face-profiles` | Reset facial bio-data | Yes (HR/Self) |
| `GET` | `/employees/timeline/:id` | Fetch career progression logs | Yes |
| `PATCH` | `/employees/:id/status` | Transition employee status (Probation->Active) | Yes (HR) |

### Example Contract: Create Employee
- **Endpoint**: `POST /api/v1/employees`
- **Request Body**:
  ```json
  {
    "employeeCode": "EMP-00109",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@company.com",
    "hireDate": "2026-06-01",
    "departmentId": "dept-1",
    "positionId": "pos-2"
  }
  ```
- **Response (210 Created)**:
  ```json
  {
    "id": "emp-98765",
    "employeeCode": "EMP-00109",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@company.com",
    "status": "ACTIVE",
    "createdAt": "2026-06-07T14:50:00Z"
  }
  ```

---

## 5. DEPARTMENTS & POSITIONS (`/api/v1/departments` & `/api/v1/positions`)

| HTTP Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `GET` | `/departments` | List all departments | Yes |
| `POST` | `/departments` | Create new department | Yes (HR) |
| `GET` | `/departments/:id` | View department stats & members | Yes |
| `PATCH` | `/departments/:id` | Edit department details | Yes (HR) |
| `DELETE` | `/departments/:id` | Remove department (cascades null to members)| Yes (HR) |
| `GET` | `/departments/:id/employees` | List members inside department | Yes |
| `GET` | `/positions` | List roles/positions | Yes |
| `POST` | `/positions` | Create a new position | Yes (HR) |
| `GET` | `/positions/:id` | View position metrics | Yes |
| `PATCH` | `/positions/:id` | Edit position details | Yes (HR) |
| `DELETE` | `/positions/:id` | Remove position from directory | Yes (HR) |
| `GET` | `/positions/:id/employees` | List employees with this position | Yes |

---

## 6. ATTENDANCE MANAGEMENT MODULE (`/api/v1/attendance`)

| HTTP Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `GET` | `/attendance` | Fetch attendance records (filters: date range, emp)| Yes |
| `GET` | `/attendance/today` | Fetch real-time dashboard stats for today | Yes |
| `POST` | `/attendance/check-in` | Perform check-in validation | Yes |
| `POST` | `/attendance/check-out` | Perform check-out validation | Yes |
| `GET` | `/attendance/:id/logs` | Fetch specific logs/geolocations of checkin | Yes (HR) |
| `GET` | `/attendance/employee/:empId` | Fetch calendar logs for single employee | Yes |
| `POST` | `/attendance/adjust` | Manual adjustment of attendance (HR override) | Yes (HR) |
| `GET` | `/attendance/shifts` | Get all shifts | Yes |
| `POST` | `/attendance/shifts` | Create working shifts | Yes (HR) |
| `PATCH` | `/attendance/shifts/:id` | Edit shift timings | Yes (HR) |
| `DELETE` | `/attendance/shifts/:id` | Remove a shift | Yes (HR) |
| `POST` | `/attendance/face-match` | Verify camera upload with embedding JSON | Yes |

### Example Contract: Check-in
- **Endpoint**: `POST /api/v1/attendance/check-in`
- **Request Body**:
  ```json
  {
    "latitude": -6.2088,
    "longitude": 106.8456,
    "faceImage": "data:image/jpeg;base64,...",
    "deviceInfo": "iPhone 15 Pro, iOS 17.2"
  }
  ```
- **Response (200 OK)**:
  ```json
  {
    "status": "SUCCESS",
    "attendance": {
      "id": "att-456",
      "checkIn": "2026-06-07T08:01:23Z",
      "status": "PRESENT"
    },
    "livenessScore": 0.992,
    "faceMatchScore": 0.978
  }
  ```

---

## 7. LEAVE MANAGEMENT MODULE (`/api/v1/leaves`)

| HTTP Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `GET` | `/leaves/requests` | List leave requests with pending filters | Yes |
| `POST` | `/leaves/requests` | Submit leave request form | Yes |
| `GET` | `/leaves/requests/:id` | Get details of a single request | Yes |
| `PATCH` | `/leaves/requests/:id` | Update/Edit pending request | Yes |
| `POST` | `/leaves/requests/:id/approve` | Approve request | Yes (Manager) |
| `POST` | `/leaves/requests/:id/reject` | Reject request | Yes (Manager) |
| `POST` | `/leaves/requests/:id/cancel` | Cancel own request | Yes |
| `GET` | `/leaves/types` | List leave types allowed | Yes |
| `POST` | `/leaves/types` | Configure new leave type (HR) | Yes (HR) |
| `PATCH` | `/leaves/types/:id` | Modify leave rules | Yes (HR) |
| `DELETE` | `/leaves/types/:id` | Remove leave type configurations | Yes (HR) |
| `GET` | `/leaves/balances/:employeeId` | Fetch user's remaining annual balances | Yes |

---

## 8. MEETINGS MODULE (`/api/v1/meetings`)

| HTTP Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `GET` | `/meetings` | List upcoming and past meetings | Yes |
| `POST` | `/meetings` | Create dynamic meeting and link participants | Yes |
| `GET` | `/meetings/:id` | Get meeting details and attendees | Yes |
| `PATCH` | `/meetings/:id` | Edit details/reschedule | Yes |
| `DELETE` | `/meetings/:id` | Cancel/Delete meeting slot | Yes |
| `POST` | `/meetings/:id/notes` | Save real-time meeting notes | Yes |
| `POST` | `/meetings/:id/generate-summary` | Use AI to summarize and post to workspace | Yes |
| `POST` | `/meetings/:id/rsvp` | Update participant attendance RSVP status | Yes |

---

## 9. NOTIFICATION CENTER (`/api/v1/notifications`)

| HTTP Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `GET` | `/notifications` | List user's notifications | Yes |
| `PATCH` | `/notifications/:id/read` | Mark single notification as read | Yes |
| `POST` | `/notifications/read-all` | Mark all user notifications as read | Yes |
| `POST` | `/notifications/token` | Save device push token (FCM tokens) | Yes |
| `DELETE` | `/notifications/token/:token` | Revoke push device registration | Yes |
| `POST` | `/notifications/broadcast` | Send global announcements (Admin/HR) | Yes (HR) |

---

## 10. AI ASSISTANT & KNOWLEDGE BASE RAG (`/api/v1/ai` & `/api/v1/documents`)

| HTTP Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `GET` | `/ai/conversations` | List user chat histories | Yes |
| `POST` | `/ai/conversations` | Create a new AI conversation session | Yes |
| `GET` | `/ai/conversations/:id` | Fetch specific conversation messages | Yes |
| `DELETE` | `/ai/conversations/:id` | Archive/Delete chat history | Yes |
| `POST` | `/ai/conversations/:id/messages` | Send user message and stream AI response | Yes |
| `GET` | `/documents` | List company knowledge documents | Yes |
| `POST` | `/documents` | Upload handbook/SOP and trigger chunking/embedding| Yes (HR) |
| `GET` | `/documents/:id` | Retrieve document details and chunks | Yes (HR) |
| `DELETE` | `/documents/:id` | Remove document + drop semantic indexes | Yes (HR) |
| `POST` | `/ai/query` | Single-shot question over knowledge documents | Yes |
| `GET` | `/ai/analytics/attendance` | AI query specifically about attendance metrics | Yes (HR/Manager) |
| `GET` | `/ai/analytics/leave` | AI summary reports on leave trends | Yes (HR/Manager) |

---

## 11. ANALYTICS MODULE (`/api/v1/analytics`)

| HTTP Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `GET` | `/analytics/headcount` | Workforce statistics, growth, and turnovers | Yes (HR/Manager) |
| `GET` | `/analytics/attendance-rates` | Attendance rates, late-in stats, geofence violations | Yes (HR/Manager) |
| `GET` | `/analytics/leave-patterns` | Leaves patterns, overlap spikes, popular categories | Yes (HR/Manager) |
| `GET` | `/analytics/meetings-load` | Meetings stats, avg duration, top participants | Yes (HR/Manager) |
| `GET` | `/analytics/dashboard/summary` | Combined dashboard KPIs payload | Yes |
| `GET` | `/analytics/export` | Download CSV/PDF exports of reports | Yes (HR/Manager) |

---

## 12. AUDIT LOGS & HEALTH MODULE (`/api/v1/system`)

| HTTP Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `GET` | `/system/logs` | Query company audit logs | Yes (HR/Admin) |
| `GET` | `/system/health` | Service health status | No |
| `GET` | `/system/limits` | Active company tenant limits checklist | Yes (Admin) |
| `POST` | `/system/seed-permissions` | Seed standard system permissions (S-Admin) | Yes (S-Admin) |
| `GET` | `/system/metrics` | Fetch Prometheus metrics endpoint | No |
| `POST` | `/system/clear-cache` | Clear active cache keys | Yes (Admin) |
