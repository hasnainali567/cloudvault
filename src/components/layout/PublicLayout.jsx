import React from 'react'
import { Outlet } from 'react-router-dom'
import Header from './header/Header'
import { Toaster } from 'sonner'

const PublicLayout = () => {
    return (
        <div className='w-screen h-screen flex flex-col'>
            <Header />
            <main className='flex-1'>
                <Outlet />
                <Toaster />
            </main>
        </div>
    )
}

export default PublicLayout