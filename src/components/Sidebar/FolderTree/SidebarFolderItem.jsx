import { SidebarMenuButton, SidebarMenuSubButton, SidebarMenuSubItem } from '@/components/ui/sidebar'
import { Folder } from 'lucide-react'
import React from 'react'
import { Link } from 'react-router-dom'

const SidebarFolderItem = ({ folder }) => {
    return (
        <SidebarMenuSubItem>
            <SidebarMenuSubButton asChild className={'flex items-center gap-3 py-5 px-3 rounded-md hover:bg-my-primary/5! active:bg-my-primary/10! data-[state=active]:bg-my-primary cursor-pointer group'}>
                <Link to={`/dashboard/folders/${folder._id}`}>
                    <Folder size={18} />
                    <span className='truncate'>
                        {folder.name}
                    </span>
                </Link>
            </SidebarMenuSubButton>
        </SidebarMenuSubItem>
    )
}

export default SidebarFolderItem