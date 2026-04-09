import { Button } from '@/components/ui/button'
import React from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'

const Header = () => {
    const location = useLocation()
    const isLoginPage = location.pathname === '/login'
    return (
        <header className='w-full p-10 py-3 flex justify-between items-center border-b border-white/20 text-sm backdrop-blur-2xl bg-white/10 font-light'>
            <h3 className='text-xl'>CloudVault</h3>
            <div className='flex gap-4 items-center'>
                <NavLink>Support</NavLink>
                <NavLink>Security</NavLink>
                <NavLink>About</NavLink>
                {
                    isLoginPage ? (
                        <NavLink to={'/signup'}  className={({ isActive }) => isActive ? "text-amber-700" : ''}><Button className={'rounded-full py-4 px-4 text-base'}>Sign Up</Button></NavLink>
                    ) : (
                        <NavLink to={'/login'} className={({ isActive }) => isActive ? "text-amber-700" : ''}><Button className={'rounded-full py-4 px-4 text-base'}>Login</Button></NavLink>
                    )
                }
            </div>
        </header>
    )
}

export default Header