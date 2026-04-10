import React, { useMemo } from 'react'
import { Card, CardContent, CardHeader } from '../../ui/card'
import { FaFolder } from 'react-icons/fa6'
import { formatDate, formatSize } from '@/helpers'
import { useNavigate } from 'react-router-dom'
import Menu from './Menu'

const FolderItem = ({ folder }) => {
    const navigate = useNavigate();
    const formattedDate = useMemo(() => formatDate(folder.createdAt), [folder.createdAt])
    const formattedSize = useMemo(() => formatSize(folder.size), [folder.size])

    return (
        <Card
            onClick={() => navigate(`/dashboard/folders/${folder._id}`)}
            variant='default'
            className={`bg-linear-to-tr from-purple/50 from-5% via-my-surface  to-my-surface/70  rounded-xl w-full cursor-pointer justify-between max-h-50 h-40'`} >
            <CardHeader>
                <div className='flex justify-between items-start'>
                    <div className={`p-2 sm:p-3 bg-purple/30! rounded-md`}>
                        <FaFolder className={`size-6! sm:size-8! shrink-0! text-purple`} />
                    </div>
                    <Menu />
                </div>
            </CardHeader>
            <CardContent>
                <div className='flex flex-col'>
                    <h2 className='text-base sm:text-lg font-medium text-text-primary truncate mr-2'>{folder.name}</h2>
                    <div className='flex flex-col md:flex-row md:items-center md:gap-1 text-text-secondary'>

                        <p className='text-xs md:text-sm truncate m-0!'>{formattedSize}</p> <span className='hidden md:flex'>•</span>
                        <p className='text-xs md:text-sm truncate m-0!'>{formattedDate}</p>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}

export default FolderItem