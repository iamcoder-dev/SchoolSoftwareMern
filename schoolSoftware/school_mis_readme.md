# School Management System — README

> All-in-one school MIS: multi-exam support (First/Second/Final/Unit tests), full class range (Nursery → 12+), marksheets, attendance, fees — **single role: Admin** (Principal/Owner).

---

## Project overview
A web-based School Management System built as a modern MERN-style (or similar) application. The system supports:
- Multiple exams/terms (First Term, Second Term, Third/Final, Monthly tests, Pre-board)
- All classes from Nursery → 12+
- Subject-wise marks entry, automatic totals, percentages, grades, remarks
- Marksheet generation (per exam & per class) and PDF/print templates (including Nepali standard templates)
- Attendance, fee/invoice management, backups, templates and settings

**Important:** This repository targets a single user role: **Admin**. There are no separate Teacher or Accountant roles; the Admin manages all data and responsibilities.

---

## Contents of this README
1. Requirements (frontend + backend)
2. System design (models & high-level API)
3. Admin role & permissions (single-role specifics)
4. Key UI/UX notes (auto-save, templates, printing)
5. Deployment & operations
6. Development & testing

---

# 1) Requirements

## Frontend requirements
**Recommended stack**: React (Vite or Create React App), TypeScript (optional but recommended), Tailwind CSS, React Router, Axios or Fetch, Zustand/Redux/Context for state, Vite for dev.

**Pages / Screens**
- Login (Admin)
- Dashboard (school summary, quick actions)
- Students (list, add/edit/import CSV)
- Classes & Sections (CRUD)
- Subjects (CRUD)
- Exams & Terms (configure exam types: First/Second/Final, add exam sessions)
- Marks Entry (per exam → select class → subject → students) — auto-save per cell with debounce
- Marksheet Generator (preview → select template → export PDF/Print)
- Attendance (daily entry, monthly view)
- Fees & Invoices (create, view, payment status)
- Templates Manager (upload/manage Nepali/other PDF/HTML templates)
- Settings (academic year, grading schemes, pass marks, timezone, language)
- Backups & Import/Export
- Audit Logs & Version History viewer

**Components & UX**
- Reusable data table with inline editing and optimistic UI
- Auto-save indicator (Saved / Saving... / Error)
- Undo/Reset (per-entry) for recently changed data
- Template preview modal and PDF generation preview
- Responsive design (mobile/tablet/desktop)
- Accessibility: semantic HTML, keyboard nav, labels, ARIA attributes

**Client-side features**
- JWT storage (httpOnly cookies preferred; fallback: secure localStorage)
- Input validation & form-level validation
- Debounced auto-save (e.g., 500–1500ms) with conflict handling
- Offline/poor-network feedback and retry queue for saves
- Pagination, filtering, search on large lists (students/marks)
- Localization-ready (i18n), support Nepali date/number conventions

**Dev tools & testing**
- ESLint, Prettier, TypeScript checks (if used)
- Unit tests for components (Jest + React Testing Library)
- End-to-end tests (Cypress)


## Backend requirements
**Recommended stack**: Node.js + Express (or NestJS) + TypeScript (optional), MongoDB (or PostgreSQL), Mongoose/Prisma.

**Auth & Security**
- Single role: Admin; secure authentication (bcrypt password hashing)
- JWT with refresh tokens OR session cookies (httpOnly)
- Rate-limiting, strong password policy, CSRF protection if using cookies
- Role gating simplified: only Admin role exists; endpoints expect Admin token

**Core models (suggested collections/tables)**
- `Admin` — credentials, profile, permissions flags
- `Student` — name, roll, dob, classId, section, guardian, contact, admission no., custom fields
- `Class` — name (Nursery, KG, 1..12+), sections
- `Subject` — name, code, maxMarks, classIds
- `Exam` — title (First Term...), start/end, examType, enabledClasses
- `Marks` — studentId, classId, examId, subjectId, marksObtained, isFinalized, timestamps, version
- `Attendance` — studentId, date, status (P/A/L), classId, recordedBy
- `Fees` — studentId, invoiceNo, amount, discounts, status (paid/unpaid), payments[]
- `Template` — name, type (marksheet/character), fileRef, defaultPerClass
- `Settings` — academicYear, gradingScheme, passMarks, schoolInfo
- `AuditLog` — who(adminId), action, target(multiple), before/after, timestamp

**Key API endpoints (examples)**
- `POST /api/auth/login` — returns auth token
- `POST /api/auth/refresh` — refresh token
- `GET /api/students` — list (with filters/pagination)
- `POST /api/students` — create
- `PUT /api/students/:id` — update
- `GET /api/classes`, `POST /api/classes`...
- `GET /api/exams`, `POST /api/exams` — create exam sessions
- `POST /api/marks/bulk` — bulk upsert marks (debounced/save points)
- `GET /api/marks?classId=&examId=&subjectId=` — read marks
- `POST /api/marks/finalize` — finalize totals/grades for a class/exam
- `GET /api/marksheets/preview?classId=&examId=` — generate preview
- `POST /api/templates` — upload templates
- `GET /api/backup/export` — export data backup

**Business logic & behavior**
- Auto-save: small writes per mark cell should be accepted; server must support idempotent upserts and optimistic concurrency (versioning). Returns saved timestamp.
- Finalization: Admin may finalize marksheets for publishing. Finalized records are write-protected (only Admin may un-finalize).
- Grades: compute totals, percentages, grade boundaries from `Settings`.
- Templates: allow server-side PDF rendering (Puppeteer / wkhtmltopdf) or client-side HTML → print to PDF.
- Import/Export: CSV/Excel import for students & marks; full JSON backup for DB restore.

**Performance & scaling**
- Index `studentId`, `classId`, `examId` on marks collection for fast reads by class/exam
- Use bulk writes for batch marks operations
- Background job queue (Bull/Queue) for heavy tasks: PDF generation, backups, large imports

**Monitoring & backups**
- Audit logs for changes, especially marks & fees
- Daily automated backups (off-site), export endpoints
- Health-check endpoint, Prometheus metrics optional

---

# 2) System design (high level)
(Models above + API endpoints). Use an ER diagram in design docs — keep models normalized for SQL or denormalized for MongoDB as appropriate.

---

# 3) Admin role & permissions (single-role)
**Role:** `Admin` (Principal/Owner/Director)
**Permissions:** full CRUD on all models (Students, Classes, Subjects, Exams, Marks, Attendance, Fees, Templates, Settings, Backups). Able to:
- Add/edit/delete students, staff records
- Enter and edit marks for any class/exam
- Finalize marksheets and un-finalize if necessary
- Generate/print marksheets & certificates
- Configure grading, templates, enable/disable exams
- See financial reports and edit fees
- Manage backups and run imports/exports

**Notes:**
- There are no separate Teacher/Accountant roles in this variant. If you want minimal separation later, add role flags or a `Staff` entity with limited `permissions` managed by Admin.

---

# 4) UI/UX & workflow notes
- **Auto-save**: show per-row/per-cell saved status; implement debounce (500–1500ms). Provide undo/reset for a short window (e.g., 30s).
- **Data conflict**: server returns version; client merges or prompts Admin when conflicts occur.
- **Template preview**: allow HTML/CSS or PDF template upload and preview modal.
- **Printing**: recommended server-side PDF generation for consistent prints.
- **Search & filters**: class, section, roll, name, exam, subject.

---

# 5) Deployment & environment
**Env vars (example)**
- `NODE_ENV=production`
- `PORT=4000`
- `DATABASE_URL=mongodb://...` or `POSTGRES_URL=`
- `JWT_SECRET=`
- `JWT_REFRESH_SECRET=`
- `SMTP_HOST/USER/PASS` (for notifications)
- `STORAGE_PROVIDER=` (S3 or local)
- `PDF_SERVICE` (optional)

**Deployment**
- Containerize (Dockerfile) for frontend & backend
- Use a process manager (PM2) or container orchestration (Kubernetes) for scale
- Setup automated CI (GitHub Actions) to run tests and build

---

# 6) Development & testing
- Unit tests: Jest for backend, React Testing Library for frontend
- Integration tests: API contract tests
- E2E: Cypress tests for major flows (marks entry → finalize → generate marksheet)

---

# Quick start (dev)
1. Clone repo
2. Create `.env` files (see `examples/.env.example`)
3. `cd backend && npm install && npm run dev`
4. `cd frontend && npm install && npm run dev`

---

# Notes & next steps
- This README is intentionally focused on single-role (Admin) deployments. If you later want to split responsibilities (Teacher, Accountant), add a `role` field and permission middleware.
- If you want, I can also produce:
  - Complete API spec (OpenAPI/Swagger)
  - Database schema (Mongoose models / Prisma schema)
  - Example front-end components and sample marks entry wireframe

---

© School MIS Boilerplate — Generated README

