import { Navigate, Outlet } from 'react-router-dom'
import useAuth from '../hooks/useAuth.js'
import LoadingState from '../components/common/LoadingState.jsx'
export default function PublicRoute() { const { user, loading } = useAuth(); if (loading) return <LoadingState fullScreen label="Loading…" />; return user ? <Navigate to="/" replace /> : <Outlet /> }
