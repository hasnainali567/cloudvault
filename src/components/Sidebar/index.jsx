import React from 'react'
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuAction, SidebarMenuButton, SidebarMenuItem, SidebarMenuSkeleton, SidebarMenuSub, SidebarMenuSubButton, SidebarMenuSubItem, SidebarSeparator, useSidebar } from '../ui/sidebar'
import Header from './Header'
import Options from './Options'
import { useGetSidebarFolders } from '@/lib/queries'
import FolderTree from './FolderTree'


const AppSidebar = () => {
    const { data, isLoading, isError, } = useGetSidebarFolders()
    const { state } = useSidebar()
    const isCollapsed = state === 'collapsed'
    const { folders } = data || []

    console.log(folders);
    console.log(data);


    return (
        <Sidebar collapsible='icon' className={'bg-my-surface!'}>
            <Header isCollapsed={isCollapsed} />
            <SidebarContent className={'bg-my-surface'}>
                <Options />
                <SidebarSeparator className={'my-4'} />
                <SidebarGroup>
                    <SidebarGroupLabel className={'text-text-secondary'}>Folders</SidebarGroupLabel>
                    <SidebarGroupContent className={'overflow-x-auto'}>
                        <SidebarMenu>
                            {
                                isLoading && <SidebarMenuSkeleton />
                            }
                            {!isLoading && folders?.map((folder) => (
                                <FolderTree key={folder.id} folder={folder} />
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>
        </Sidebar >

    )
}

export default AppSidebar