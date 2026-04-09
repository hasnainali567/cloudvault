import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { SidebarMenuItem, SidebarMenuSub, SidebarMenuSubButton } from '@/components/ui/sidebar'
import { ChevronDown, Folder } from 'lucide-react'
import React from 'react'
import SubFolderTree from './SubFolderTree'
import SidebarFolderItem from './SidebarFolderItem'
import { Link, useNavigate } from 'react-router-dom'

const FolderTree = ({ folder }) => {
    const navigate = useNavigate()

    if (!folder.hasChildren) {
        return (
            <SidebarFolderItem folder={folder} key={folder._id} />
        )
    }

    return (
        <Collapsible defaultOpen={false} className='group'>
            <SidebarMenuItem>
                <SidebarMenuSubButton
                    asChild
                    onClick={() => navigate(`/dashboard/folders/${folder._id}`)}
                    className='flex items-center gap-3 py-5 px-3 rounded-md hover:bg-my-primary/5! active:bg-my-primary/10! data-active:bg-my-primary cursor-pointer group'>
                    <div className='flex items-center gap-3'>
                        <Folder size={18} />
                        <span>{folder.name}</span>
                        <CollapsibleTrigger asChild onClick={(e) => e.stopPropagation()} className='hover:bg-my-primary/10 p-1 rounded-md size-6!'>
                            <ChevronDown size={16} className='ml-auto transition-transform group-data-[state=open]:rotate-180' />
                        </CollapsibleTrigger>
                    </div>
                </SidebarMenuSubButton>
                <CollapsibleContent>
                    <SidebarMenuSub className='pl-8 overflow-x-auto'>
                        <SubFolderTree folderId={folder._id} />
                    </SidebarMenuSub>
                </CollapsibleContent>
            </SidebarMenuItem>
        </Collapsible>
    )
}

export default FolderTree