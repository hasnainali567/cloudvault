import React from 'react'
import { FaCloudBolt } from 'react-icons/fa6'
import { SidebarHeader } from '../ui/sidebar'

const Header = ({ isCollapsed }) => {
    return (
        <SidebarHeader className={`border-b border-border py-3 ${isCollapsed ? '' : 'px-4'} bg-my-surface`}>
            <div className='flex items-center justify-between'>

                <div className='flex items-center gap-3'>
                    {/* Logo — always visible */}
                    <div className='flex size-9 shrink-0 items-center justify-center rounded-xl bg-my-primary'>
                        <FaCloudBolt size={17} color='white' />
                    </div>

                    {/* Hide text when collapsed */}
                    {!isCollapsed && (
                        <div className='flex flex-col'>
                            <span className='text-sm font-medium leading-tight text-text-primary'>
                                CloudVault
                            </span>
                            <span className='text-xs leading-tight text-text-secondary'>
                                Personal workspace
                            </span>
                        </div>
                    )}
                </div>

                {/* Hide badge when collapsed */}
                {!isCollapsed && (
                    <span className='rounded-full bg-my-primary/20 px-2 py-0.5 text-[10px] font-medium text-my-primary'>
                        Pro
                    </span>
                )}

            </div>
        </SidebarHeader>
    )
}

export default React.memo(Header)