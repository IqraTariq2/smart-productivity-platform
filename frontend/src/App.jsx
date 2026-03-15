import { Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import StudentDashboardLayout from './layouts/StudentDashboardLayout';
import InstructorDashboardLayout from './layouts/InstructorDashboardLayout';
import HomePage from './pages/HomePage';
import MarketplacePage from './pages/MarketplacePage';
import CourseDetailPage from './pages/CourseDetailPage';
import LearningPlayerPage from './pages/LearningPlayerPage';
import StudentDashboardPage from './pages/StudentDashboardPage';
import InstructorDashboardPage from './pages/InstructorDashboardPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import ProfilePage from './pages/ProfilePage';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50">
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/courses" element={<MarketplacePage />} />
          <Route path="/courses/:courseId" element={<CourseDetailPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
        </Route>

        <Route path="/learn/:courseId" element={<LearningPlayerPage />} />

        <Route element={<StudentDashboardLayout />}>
          <Route path="/student/dashboard" element={<StudentDashboardPage />} />
        </Route>

        <Route element={<InstructorDashboardLayout />}>
          <Route
            path="/instructor/dashboard"
            element={<InstructorDashboardPage />}
          />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
