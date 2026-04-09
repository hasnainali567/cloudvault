import { SidebarMenuSkeleton, SidebarMenuSubButton, SidebarMenuSubItem } from '@/components/ui/sidebar';
import { useGetSidebarFoldersChildren } from '@/lib/queries'
import React, { useMemo } from 'react'
import SidebarFolderItemCollapsible from './SidebarFolderItemCollapsible';
import SidebarFolderItem from './SidebarFolderItem';
import { RotateCcw } from 'lucide-react';

const SubFolderTree = ({ folderId }) => {
    const { data, isLoading, isError, refetch, isRefetchError } = useGetSidebarFoldersChildren(folderId);
    const { folders } = data || {};

    const skeltons = useMemo(() => {
        return Array.from({ length: 3 }).map((_, index) => (
            <SidebarMenuSkeleton key={index} />
        ))
    }, [])

    return (
        <>
            {
                isLoading && skeltons
            }
            {!isLoading && !isError && folders?.map((subFolder) => (
                subFolder.hasChildren ? <SidebarFolderItemCollapsible folder={subFolder} key={subFolder._id} /> : <SidebarFolderItem folder={subFolder} key={subFolder._id} />
            ))}
            {
                isError && <SidebarMenuSubItem>
                    <SidebarMenuSubButton className='text-red/80  hover:bg-red/20 active:bg-red/30 cursor-pointer' onClick={refetch}>
                        <div className='flex items-center gap-2 rounded-md'>
                            <RotateCcw size={16} className='group-data-[state=hover]:animate-spin' />
                            <span className='truncate'>Error loading...</span>
                        </div>
                    </SidebarMenuSubButton>
                </SidebarMenuSubItem>
            }
            {
                isRefetchError && <SidebarMenuSubItem>
                    <SidebarMenuSubButton className='text-red/80  hover:bg-red/20 active:bg-red/30 cursor-pointer' onClick={refetch}>
                        <div className='flex items-center gap-2 rounded-md'>
                            <span className='truncate'>Error loading...</span>
                        </div>
                    </SidebarMenuSubButton>
                </SidebarMenuSubItem>
            }
        </>
    )
}

export default SubFolderTree