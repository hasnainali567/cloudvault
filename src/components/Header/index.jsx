import { Bell, Settings } from 'lucide-react'
import React from 'react'
import SearchInput from './SearchInput'

const Header = () => {
    return (
        <header className='w-full py-2 flex justify-between items-center border-white/20 text-sm font-light  mb-4 '>
            <SearchInput />
            {/* <div className='flex gap-4 items-center'>
                <Bell />
                <Settings />
            </div> */}
        </header>
    )
}

export default Header