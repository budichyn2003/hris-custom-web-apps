# StackPlus PeopleOS - 12-Sprint MVP Roadmap

This document maps out the 12 sprints (assuming 2-week intervals) required to take the **StackPlus PeopleOS** platform from this foundation phase to production-ready MVP launch.

---

```mermaid
gantt
    title StackPlus PeopleOS MVP Roadmap
    dateFormat  X
    axisFormat %d
    section Phase 1: Security & Org
    Sprint 1: Auth & Tenancy       :active, 1, 3
    Sprint 2: UI Shells & Login    : 3, 5
    Sprint 3: Core Employee DB     : 5, 7
    Sprint 4: Directories & Profile: 7, 9
    section Phase 2: Logistics
    Sprint 5: Attendance Logic     : 9, 11
    Sprint 6: Check-In Scan UI     : 11, 13
    Sprint 7: Leave Workflows      : 13, 15
    Sprint 8: Leaves Hub Calendar  : 15, 17
    section Phase 3: AI & Communication
    Sprint 9: Meeting Scheduler    : 17, 19
    Sprint 10: Notification Engine : 19, 21
    Sprint 11: AI Assistant & RAG  : 21, 23
    section Phase 4: Finalization
    Sprint 12: Analytics & Launch  : 23, 25
```

---

## PHASE 1: CORE INFRASTRUCTURE & ORGANIZATIONS

### Sprint 1: Tenancy, Authentication & RBAC
- **Backend**: Implement multi-tenant signup APIs, JWT tokens with refresh cycles, password hashing, and NestJS RBAC Guards.
- **Database**: Seed default system permissions and test tenant workspace creation commands.
- **Success Criteria**: Able to register a tenant, login, secure endpoint requests with JWT headers.

### Sprint 2: UI Shells & Layouts
- **Web**: Build full UI dashboard layout, collapsible sidebar, top bar, alert notifications panel, and dark mode toggles.
- **Mobile**: Create clean landing page, login with biometric FaceID / TouchID unlock integration.
- **Success Criteria**: User log in successfully renders dynamic page grids.

### Sprint 3: Core Employee Database
- **Backend**: Implement Employee profile endpoints (Personal details, contracts, emergency contacts, timelines).
- **Web**: Design employee editor sheets for HR Admins to create new records.
- **Success Criteria**: HR Managers can add, modify, and terminate active employee records.

### Sprint 4: Directories, Timeline & Org Chart
- **Web**: Build the search directory with filters, career timeline grids, and interactive Org Chart tree structure.
- **Mobile**: Create a contact directory screen with search filters and phone dialer triggers.
- **Success Criteria**: Search/Filter employees, display visual reporting structures.

---

## PHASE 2: ATTENDANCE & LEAVE LOGISTICS

### Sprint 5: Attendance Log Engine
- **Backend**: Set up attendance status resolution rules (Late detection, WFH thresholds, shifts scheduler APIs).
- **Database**: Create indexes to speed up historical checks.
- **Success Criteria**: System flags checks as PRESENT, LATE, or ABSENT based on shifts.

### Sprint 6: Scanner Viewports (Geofence & Face Recognition)
- **Web**: Design geofence tracking using maps.
- **Mobile**: Camera preview integration with overlay scanning indicators. Compare face scan embeddings with DB FaceProfile records.
- **Success Criteria**: Geolocation checked and verified on device with check-in feedback under 3 seconds.

### Sprint 7: Leave Quotas & Allocation
- **Backend**: Set up annual leave balance formulas, maternity limits, and leave request APIs.
- **Web**: Create custom leave configurations (e.g. sick leaves require medical certificate attachments).
- **Success Criteria**: Users can request leave dates, calculating balances accurately.

### Sprint 8: Leaves Hub & Approval Panel
- **Web**: Design the team-wide Leave Calendar. Build inline approval sheets for team managers.
- **Mobile**: Request leave forms and request tracking lists.
- **Success Criteria**: Leaves request triggers real-time notifications to supervisors for rapid approvals.

---

## PHASE 3: MEETING SCHEDULER & AI INTEGRATIONS

### Sprint 9: Meeting Planner & Syncs
- **Backend**: Create meeting invite APIs. Integrate Google Calendar token exchange flows.
- **Web**: Weekly calendar views and meeting note editor tabs.
- **Success Criteria**: Meetings trigger calendar entries and dispatch email invitations.

### Sprint 10: Notification Engine (In-App, Push & Email)
- **Backend**: Integrate Firebase Cloud Messaging (FCM) and email triggers.
- **Web/Mobile**: Register device tokens and notification centers.
- **Success Criteria**: Instant notification delivery for approvals, late logins, and meetings.

### Sprint 11: Conversational AI & RAG Knowledge Base
- **Backend**: Integrate OpenAI API or gemini endpoint. Implement RAG pipeline (document parser, text chunking, and vector database embeddings).
- **Web**: Document upload UI panel and split chat workspace.
- **Success Criteria**: Natural language responses to employee questions (e.g., *"What is our remote work policy?"*) under 5 seconds.

---

## PHASE 4: ANALYTICS & MVP RELEASE

### Sprint 12: Workforce Analytics & Production Deployments
- **Backend**: Set up performance indicators (productivity, headcount stats, leaves summary).
- **Web**: Dynamic chart widgets (attendance, department statistics).
- **Deployment**: Deploy NestJS app and React client to Vercel/Render, host PostgreSQL database on AWS RDS/Supabase.
- **Success Criteria**: All core KPIs visible in one dashboard, system uptime audited at 99.9%.
