import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { FOLDER_MENU_ACTIONS } from '@/lib/constant'
import React from 'react'
import { BiDotsVerticalRounded } from 'react-icons/bi'

const Menu = ({ folderId }) => {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger>
                <BiDotsVerticalRounded size={20} className='size-5! shrink-0!' />
            </DropdownMenuTrigger>
            <DropdownMenuContent className={'bg-my-on-surface/50 backdrop-blur-2xl border-2'}>
                <DropdownMenuGroup>
                    <DropdownMenuLabel className={'text-text-secondary'}>Actions</DropdownMenuLabel>
                    {FOLDER_MENU_ACTIONS.map((item, idx) => (
                        <>
                            {item.action === 'Trash' && <DropdownMenuSeparator key={FOLDER_MENU_ACTIONS.length} />}
                            <DropdownMenuItem key={idx} className={`${item.cutomStyle} cursor-pointer text-text-secondary hover:bg-text-secondary/30!`}>
                                {item.icon} {item.action}
                            </DropdownMenuItem>
                        </>
                    ))}
                </DropdownMenuGroup>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}

export default Menu