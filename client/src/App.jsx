import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout.jsx'
import ProtectedRoute from './routes/ProtectedRoute.jsx'
import PublicRoute from './routes/PublicRoute.jsx'
import DashboardPage from './pages/DashboardPage.jsx'
import ApplicationsPage from './pages/ApplicationsPage.jsx'
import ApplicationDetailsPage from './pages/ApplicationDetailsPage.jsx'
import InterviewsPage from './pages/InterviewsPage.jsx'
import KanbanPage from './pages/KanbanPage.jsx'
import CalendarPage from './pages/CalendarPage.jsx'
import AnalyticsPage from './pages/AnalyticsPage.jsx'
import SettingsPage from './pages/SettingsPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import RegisterPage from './pages/RegisterPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
export default function App() {
    return <BrowserRouter><Routes>
        <Route element={<PublicRoute />}><Route path="/login" element={<LoginPage />} /><Route path="/register" element={<RegisterPage />} /></Route>
        <Route element={<ProtectedRoute />}><Route element={<Layout />}>
            <Route path="/" element={<DashboardPage />} /><Route path="/applications" element={<ApplicationsPage />} /><Route path="/applications/:id" element={<ApplicationDetailsPage />} /><Route path="/kanban" element={<KanbanPage />} /><Route path="/interviews" element={<InterviewsPage />} /><Route path="/calendar" element={<CalendarPage />} /><Route path="/analytics" element={<AnalyticsPage />} /><Route path="/settings" element={<SettingsPage />} />
        </Route></Route>
        <Route path="/404" element={<NotFoundPage />} /><Route path="*" element={<Navigate to="/404" replace />} />
    </Routes></BrowserRouter>
}
