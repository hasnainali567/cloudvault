import React, { forwardRef, useMemo, useState } from 'react'
import { Card, CardContent, CardHeader } from '../../ui/card'
import { FaFile } from 'react-icons/fa6'
import FileMenu from '../FileMenu'
import { formatDate } from '@/helpers'
import FileInfo from '../FileInfo'

const ImageItem = forwardRef(({ file, isHighlighted }, ref) => {
    
    const [sheetOpen, setSheetOpen] = useState(false);
    const formattedDate = useMemo(() => formatDate(file.createdAt), [file.createdAt])

    return (
        <>
            <Card ref={ref} onClick={() => setSheetOpen(true)} variant='default' className={`bg-my-primary/20 rounded-xl w-full cursor-pointer p-2.5 max-h-50 ${isHighlighted && 'border-2 border-my-secondary animate-pulse'}`}>
                <CardHeader className='p-0'>
                    <div className='w-full flex items-center gap-2 overflow-hidden'>
                        <div className='w-full flex items-center gap-2 min-w-0 flex-1'>
                            <div className='p-2 bg-my-primary/30 rounded-sm'>
                                <FaFile color='var(--color-my-primary)' className='size-4! shrink-0!' />
                            </div>
                            <div className='flex flex-col min-w-0 max-w-full flex-1'>
                                <span className='text-xs font-medium text-white truncate'>{file.name}</span>
                                <p className='text-xs text-muted-foreground m-0! truncate max-w-fit'>uploaded {formattedDate}</p>
                            </div>
                        </div>

                        <FileMenu fileId={file._id} />
                    </div>
                </CardHeader>
                <CardContent className='p-0 overflow-hidden'>
                    <div className='w-full h-full'>
                        <img
                            src={file.fileUrl}
                            alt='File Thumbnail'
                            className='w-full h-full object-fill aspect-square rounded-md bg-red'
                        />
                    </div>
                </CardContent>

            </Card>
            {
                sheetOpen && (
                    <FileInfo fileId={file._id} sheetOpen={sheetOpen} setSheetOpen={setSheetOpen} />
                )
            }
        </>
    )
})

ImageItem.displayName = 'ImageItem'

export default ImageItem