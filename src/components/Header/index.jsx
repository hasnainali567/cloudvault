import React from 'react'
import SearchInput from './SearchInput'
import { SidebarTrigger } from '../ui/sidebar'
import ViewToggle from '../Tab'

const Header = () => {
    return (
        <header className='w-full py-2 flex justify-between items-center border-white/20 text-sm font-light  mb-4 '>
            <div className='flex items-center gap-2 flex-1'>
                <SidebarTrigger size={'xl'} className={'size-10 text-xl! cursor-pointer bg-my-surface text-my-primary hover:text-my-primary hover:bg-my-on-surface!'} />
                <SearchInput />
            </div>
        </header>
    )
}

export default Header