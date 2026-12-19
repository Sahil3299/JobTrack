import { lazy, Suspense } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout.jsx'
import ProtectedRoute from './routes/ProtectedRoute.jsx'
import PublicRoute from './routes/PublicRoute.jsx'
import LoginPage from './pages/LoginPage.jsx'
import RegisterPage from './pages/RegisterPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import LoadingState from './components/common/LoadingState.jsx'

const DashboardPage = lazy(() => import('./pages/DashboardPage.jsx'))
const ApplicationsPage = lazy(() => import('./pages/ApplicationsPage.jsx'))
const ApplicationDetailsPage = lazy(() => import('./pages/ApplicationDetailsPage.jsx'))
const InterviewsPage = lazy(() => import('./pages/InterviewsPage.jsx'))
const KanbanPage = lazy(() => import('./pages/KanbanPage.jsx'))
const CalendarPage = lazy(() => import('./pages/CalendarPage.jsx'))
const AnalyticsPage = lazy(() => import('./pages/AnalyticsPage.jsx'))
const SettingsPage = lazy(() => import('./pages/SettingsPage.jsx'))

function LazyPage({ children }) {
    return <Suspense fallback={<LoadingState label="Loading page…" />}>{children}</Suspense>
}
export default function App() {
    return <BrowserRouter><Routes>
        <Route element={<PublicRoute />}><Route path="/login" element={<LoginPage />} /><Route path="/register" element={<RegisterPage />} /></Route>
        <Route element={<ProtectedRoute />}><Route element={<Layout />}>
            <Route path="/" element={<LazyPage><DashboardPage /></LazyPage>} /><Route path="/applications" element={<LazyPage><ApplicationsPage /></LazyPage>} /><Route path="/applications/:id" element={<LazyPage><ApplicationDetailsPage /></LazyPage>} /><Route path="/kanban" element={<LazyPage><KanbanPage /></LazyPage>} /><Route path="/interviews" element={<LazyPage><InterviewsPage /></LazyPage>} /><Route path="/calendar" element={<LazyPage><CalendarPage /></LazyPage>} /><Route path="/analytics" element={<LazyPage><AnalyticsPage /></LazyPage>} /><Route path="/settings" element={<LazyPage><SettingsPage /></LazyPage>} />
        </Route></Route>
        <Route path="/404" element={<NotFoundPage />} /><Route path="*" element={<Navigate to="/404" replace />} />
    </Routes></BrowserRouter>
}
