import React from 'react'
import { Outlet } from 'react-router-dom'
import { SidebarProvider } from '../ui/sidebar'
import AppSidebar from '../Sidebar'

const Layout = () => {
    return (
        <SidebarProvider>
            <div className='w-screen h-screen flex flex-col bg-[#0D0D1A]'>
                <main className='flex-1 flex relative bg-[#0D0D1A] overflow-hidden'>
                    <AppSidebar />
                    <Outlet />
                </main>
            </div>
        </SidebarProvider>
    )
}

export default Layout