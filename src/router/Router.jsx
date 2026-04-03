import { Layout } from '@/components'
import Login from '@/pages/Login'
import Signup from '@/pages/Signup'
import React from 'react'
import { Route, Routes } from 'react-router-dom'

const Router = () => {
    return (
        <Routes>
            <Route path="/" element={<Layout />}>
                <Route index element={<div>Home</div>} />
                <Route path="login" element={<Login />} />
                <Route path="signup" element={<Signup />} />
            </Route>
        </Routes>
    )
}

export default Router