import React from 'react'
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '../../ui/dropdown-menu'
import { BiDotsVerticalRounded, BiSolidRename, BiSolidTrash } from 'react-icons/bi'
import { LucideBadgeInfo } from 'lucide-react'
import { FaStar } from 'react-icons/fa6'
import FileInfo from '../FileInfo'
import { FILE_MENU_ACTIONS } from '@/lib/constant'

const FileMenu = ({ fileId }) => {
    const [sheetOpen, setSheetOpen] = React.useState(false);

    return (
        <>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <BiDotsVerticalRounded className='size-5!' />
                </DropdownMenuTrigger>
                <DropdownMenuContent align='end' className={'bg-my-surface/70 backdrop-blur-2xl border-2 shadow-my-surface shadow'}>
                    <DropdownMenuGroup>
                        <DropdownMenuLabel className={'text-text-secondary font-medium'}>Actions</DropdownMenuLabel>

                        <DropdownMenuItem onSelect={(e) => {e.stopPropagaion(); setSheetOpen(true)}} className='cursor-pointer text-text-secondary hover:bg-text-secondary/30!'>
                            <LucideBadgeInfo className='size-4!' />
                            Details
                        </DropdownMenuItem>
                        <DropdownMenuItem className='cursor-pointer  text-text-secondary hover:bg-text-secondary/30!'>
                            <FaStar />
                            Favourite
                        </DropdownMenuItem>
                        <DropdownMenuItem className='cursor-pointer  text-text-secondary hover:bg-text-secondary/30!'>
                            <BiSolidRename />
                            Rename
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className='cursor-pointer  text-text-secondary hover:bg-text-secondary/30!'>
                            <BiSolidTrash />
                            Trash
                        </DropdownMenuItem>
                    </DropdownMenuGroup>
                </DropdownMenuContent>
            </DropdownMenu>
            {sheetOpen &&
                <FileInfo sheetOpen={sheetOpen} setSheetOpen={setSheetOpen} fileId={fileId} />
            }
        </>
    )
}

export default FileMenu