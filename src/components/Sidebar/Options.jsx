import React from 'react'
import { SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '../ui/sidebar'
import { SIDEBAR_ITEMS } from '@/lib/constant'
import { NavLink } from 'react-router-dom'

const Options = () => {
    return (
        <SidebarGroup>
            <SidebarGroupLabel className={'my-4 mb-2'}>
                <div className='flex items-center gap-2 text-sm font-medium '>
                    <span>My Vault</span>
                </div>
            </SidebarGroupLabel>
            <SidebarGroupContent>
                <SidebarMenu>
                    {SIDEBAR_ITEMS.map((item, index) => (
                        <NavLink to={item.url}>
                            {({ isActive }) => (
                                <SidebarMenuItem key={index}>
                                    <SidebarMenuButton isActive={isActive} className='flex items-center gap-3 text-sm text-text-secondary py-5 px-3 rounded-md hover:bg-my-primary/5 active:bg-my-primary/10 data-[active=true]:bg-my-primary/5 data-[active=true]:text-my-primary cursor-pointer'>
                                        {item.icon}
                                        <span>{item.name}</span>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            )}
                        </NavLink>
                    ))}
                </SidebarMenu>
            </SidebarGroupContent>
        </SidebarGroup>
    )
}

export default React.memo(Options)