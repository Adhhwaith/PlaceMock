# SMART PLACEMENT TRAINING & MOCK INTERVIEW SYSTEM (MCA PROJECT)

A full-stack, enterprise-grade placement preparation and mock interview platform built for MCA students, faculty coordinators, and placement officers. Designed with a modern, Spotify-inspired dark dashboard style.

---

## 🚀 Tech Stack

- **Frontend**: React.js (Vite), Vanilla CSS design tokens (Spotify-inspired dark theme), Lucide Icons, Canvas Confetti.
- **Backend**: Node.js, Express.js REST API.
- **Database**: MongoDB Atlas with Mongoose (with in-memory fallback store for instant zero-config demonstration).
- **Security**: JWT Authentication, bcrypt password hashing, strict role-based access control.
- **RAG Engine Architecture**: Visual pipeline for study material ingestion, semantic chunking, topic extraction, and human-in-the-loop faculty approval before questions enter the Question Bank.

---

## 👥 The 3 Distinct Roles

The system strictly enforces **3 roles** (no separate interviewer role; the Placement Officer is also the Interviewer):

1. **STUDENT**
   - **Dashboard**: Welcome banner, 4 performance metric cards (*Quiz Score*, *Mock Interviews*, *Average Performance*, *Upcoming Interview*), and 5 preparation categories (*Aptitude*, *Technical*, *Programming*, *Logical Reasoning*, *Communication / HR*).
   - **Quizzes**: Available tests with category, duration, and the **mandatory 20 questions standard**. Interactive test player with countdown timer, question navigator (1-20), option selection, and pass/fail confetti.
   - **Results & Attempts**: Historical performance logs, percentage, score, and correct vs. wrong answers breakdown.
   - **Mock Interviews**: View available slots, interview types, date/time, and book 1-on-1 interview sessions with the Placement Officer.
   - **Officer Feedback**: Detailed scorecards submitted by the Placement Officer covering:
     1. *Technical Knowledge*
     2. *Communication*
     3. *Confidence*
     4. *Problem Solving*
     5. *Overall Score* (0-100)
     6. *Constructive Comments & Placement Recommendation*
   - **Leaderboard**: Quiz assessment standings and mock interview readiness honors.
   - **Profile**: Academic information (CGPA, Roll Number, Semester, Target Companies) and personal details.

2. **FACULTY**
   - **Overview Dashboard**: Total quizzes, Total questions, Student participation, Average performance, live activity feed.
   - **Study Materials**: PDF and document repository tracking file size, type, and semantic chunk counts.
   - **RAG Question Generation Workflow**:
     ```
     Faculty uploads study material (PDF)
             ↓
     RAG processes the material (Chunking)
             ↓
     Extracts relevant topics / concepts
             ↓
     Retrieves relevant information
             ↓
     Generates / suggests related questions
             ↓
     Faculty reviews questions (Human-in-the-Loop)
             ↓
     Faculty edits if necessary
             ↓
     Faculty approves questions
             ↓
     Approved questions enter the Question Bank
     ```
     *Security Rule: AI-generated questions do NOT automatically become approved.*
   - **Question Bank**: View, add manually, edit, delete, and approve RAG-generated questions. Filter by the 5 categories and difficulty (*Easy*, *Medium*, *Hard*).
   - **Quiz Management**: Create 20-question quizzes, select categories, set duration, publish/unpublish quizzes.
   - **Student Performance**: Quiz-wise and student-wise score distribution with correct and wrong answers.

3. **PLACEMENT OFFICER / SUPER USER**
   *(The Placement Officer is also the Interviewer)*
   - **Placement HQ Dashboard**: Total students, Total faculty, Total quizzes, Upcoming interviews, Completed interviews, Placement readiness rate (88.5%).
   - **User Directory**: View students and faculty, provision new accounts, toggle account activation/deactivation, manage roles.
   - **Mock Interview Slot Management**: Publish interview timetable slots with date, time, venue, and video conference links.
   - **Conduct Mock Interviews**: Launch Google Meet / video rooms and conduct live sessions.
   - **Interview Feedback Submission**: Evaluate candidates across Technical Knowledge, Communication, Confidence, Problem Solving, and Overall score with actionable comments.
   - **Performance Monitoring**: Comparative trend charts, cohort trajectory analysis, and recruitment readiness audits.

---

## 🎨 Design Language (Spotify-Inspired)

- **Dark Charcoal Cards**: `#181818`, `#202020`, elevated surfaces `#242424`.
- **Signature Green Accent**: `#1DB954` and `#1ED760` with glowing hover effects.
- **Modern Typography**: Plus Jakarta Sans & Inter.
- **Fixed Left Sidebar Navigation**: Quick access icons and profile status.
- **Demo Role Switcher**: Interactive pill bar in the header allowing evaluators to switch between Student, Faculty, and Placement Officer views instantly.

---

## ⚡ How to Run

### 1. Backend Server
```bash
cd server
npm install
npm run dev
# Server runs at: http://localhost:5000/
# Health Check: http://localhost:5000/api/health
```

### 2. Frontend Client
```bash
cd client
npm install
npm run dev
# Client runs at: http://localhost:5176/ (or 5173)
```

### 3. Seeding MongoDB Atlas (Optional)
Add your MongoDB Atlas URI to `server/.env` and execute:
```bash
cd server
npm run seed
```
