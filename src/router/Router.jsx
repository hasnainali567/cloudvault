import { Layout, PublicLayout } from '@/components'
import { useAuthStore } from '@/store/authStaore'
import { Suspense, lazy } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { Progress } from '@/components/ui/progress'
import Folder from '@/pages/Folder'

const Login = lazy(() => import('@/pages/Login'))
const Signup = lazy(() => import('@/pages/Signup'))
const Home = lazy(() => import('@/pages/Home'))
const Recents = lazy(() => import('@/pages/Recents'))
const Starred = lazy(() => import('@/pages/Starred'))
const Trashed = lazy(() => import('@/pages/Trashed'))
const Verify =  lazy(() => import('@/pages/Verify'))

const Router = () => {
    const { isAuthenticated, user } = useAuthStore()

    return (
        <Suspense fallback={
            <Progress value={33} className='fixed top-0 left-0 right-0 z-50' />
        }>
            <Routes>
                {isAuthenticated && user ? (
                    <Route path="/" element={<Layout />}>
                        <Route index element={<Navigate to={'/dashboard'} replace />} />
                        <Route path="dashboard" element={<Home />} />
                        <Route path='dashboard/recent' element={<Recents />} />
                        <Route path='dashboard/starred' element={<Starred />} />
                        <Route path='dashboard/trashed' element={<Trashed />} />
                        <Route path='dashboard/folders/:id' element={<Folder />} />
                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Route>
                ) : (
                    <Route path="/" element={<PublicLayout />}>
                        <Route index element={<Navigate to={'/login'} />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/signup" element={<Signup />} />
                        <Route path="*" element={<Navigate to="/login" replace />} />
                        <Route path="/verify-email" element={<Verify />} />
                    </Route>
                )}
            </Routes>
        </Suspense>
    )
}

export default Router