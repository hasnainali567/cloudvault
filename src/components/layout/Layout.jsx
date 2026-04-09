import React from 'react'
import { Outlet } from 'react-router-dom'
import Header from '../Header'
import { SidebarProvider, SidebarTrigger } from '../ui/sidebar'
import AppSidebar from '../Sidebar'

const Layout = () => {
    return (
        <SidebarProvider>
            <div className='w-screen h-screen flex flex-col bg-[#0D0D1A]'>
                <main className='flex-1 flex relative'>
                    <AppSidebar />
                    <SidebarTrigger size={'xl'} className={'size-10 m-2 text-xl! cursor-pointer text-my-primary hover:text-my-primary hover:bg-my-primary/5'} />
                    <Outlet />
                </main>
            </div>
        </SidebarProvider>
    )
}

export default Layout