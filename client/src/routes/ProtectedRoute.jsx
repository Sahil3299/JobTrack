import { Navigate, Outlet } from 'react-router-dom'
import useAuth from '../hooks/useAuth.js'
import LoadingState from '../components/common/LoadingState.jsx'
export default function ProtectedRoute() { const { user, loading } = useAuth(); if (loading) return <LoadingState fullScreen label="Loading your workspace…" />; return user ? <Outlet /> : <Navigate to="/login" replace /> }
