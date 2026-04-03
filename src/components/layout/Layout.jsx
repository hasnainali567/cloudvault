import React from 'react'
import { Outlet } from 'react-router-dom'

const Layout = () => {
    return (
        <div className='w-screen h-screen flex flex-col'>
            <header>Clout Vault</header>
            <main className='flex-1'> <Outlet /></main>
            <footer>Footer</footer>
        </div>
    )
}

export default Layout