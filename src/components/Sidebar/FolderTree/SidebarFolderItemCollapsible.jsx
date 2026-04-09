import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { SidebarMenuSkeleton, SidebarMenuSub, SidebarMenuSubButton, SidebarMenuSubItem } from '@/components/ui/sidebar'
import { ChevronDown, Folder } from 'lucide-react'
import React from 'react'
import SidebarFolderItem from './SidebarFolderItem'
import SubFolderTree from './SubFolderTree'
import { useNavigate } from 'react-router-dom'

const SideFolderItemCOllapsible = ({ folder }) => {
    const navigate = useNavigate()

    return (

        < Collapsible defaultOpen={false} className={`group/folder/${folder.name}`}>
            <SidebarMenuSubItem>
                <SidebarMenuSubButton
                    asChild
                    onClick={() => {
                        navigate(`/dashboard/folders/${folder._id}`)
                    }}
                    className={`flex items-center gap-3 py-5 px-3 rounded-md hover:bg-my-primary/5! active:bg-my-primary/10! data-[state=active]:bg-my-primary cursor-pointer group/folder/${folder.name}`}>
                    <div className='flex items-center gap-3'>

                        <Folder size={18} />
                        <span className='truncate'>{folder.name}</span>
                        <CollapsibleTrigger asChild onClick={(e) => e.stopPropagation()} className='hover:bg-my-primary/10 p-1 rounded-md size-6!'>
                            <ChevronDown
                                onClick={(e) => e.stopPropagation()}
                                size={16} className={`ml-auto transition-transform group-data-[state=open]/folder/${folder.name}:rotate-180 size-4`} />
                        </CollapsibleTrigger>
                    </div>
                </SidebarMenuSubButton>
                <CollapsibleContent>
                    <SidebarMenuSub className='pl-8'>
                        {
                            folder?.hasChildren ? <SubFolderTree folderId={folder._id} /> : <SidebarFolderItem folder={folder} />
                        }
                    </SidebarMenuSub>
                </CollapsibleContent>
            </SidebarMenuSubItem>
        </Collapsible >
    )
}

export default SideFolderItemCOllapsible