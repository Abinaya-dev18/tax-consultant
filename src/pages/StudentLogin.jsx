import AuthLayout from '../components/AuthLayout.jsx'
import LoginCard from '../components/LoginCard.jsx'
import { studentPortalCourses, studentFeatures, studentTiles } from '../data/site.js'

export default function StudentLogin() {
  return (
    <AuthLayout
      eyebrow="TRAINING PORTAL"
      title="Welcome to Our"
      highlight="Training Portal"
      tagline="Learn | Practice | Get Certified | Build Your Career"
      items={studentPortalCourses}
      chips={studentFeatures}
    >
      <LoginCard
        role="student"
        title="Student Login"
        subtitle="Access Your Courses | Learn Online | Track Your Progress"
        idLabel="Student ID / Registered Email ID / Mobile Number"
        registerTo="/student/register"
        registerTitle="New Student Registration"
        registerText="Create your account to join our courses"
        tilesTitle="Your Learning Space"
        tiles={studentTiles}
      />
    </AuthLayout>
  )
}
