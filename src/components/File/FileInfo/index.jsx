import React from 'react'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '../../ui/sheet'
import Skeleton from './Skeleton'
import { Button } from '../../ui/button'
import { AlertCircle, RefreshCw, File, Calendar, HardDrive, User, Download, Share, Move, Copy, Plus } from 'lucide-react'
import { useGetFileDetails } from '@/lib/queries';
import { Card } from '@/components/ui/card'
import { FaStar } from 'react-icons/fa6'
import { BiPlus, BiShare, BiShareAlt, BiSolidRename, BiSolidTrash, BiTrash } from 'react-icons/bi'
import { Separator } from '@/components/ui/separator'
import Error from './Error'
import { Avatar, AvatarImage } from '@/components/ui/avatar'

const FileInfo = ({ sheetOpen, setSheetOpen, fileId }) => {
    const { data, isLoading, isError, error, refetch } = useGetFileDetails(fileId);
    const { file } = data || {};
    const { sharedWith } = file || [];


    const handleRetry = () => {
        refetch();
    };

    const formatFileSize = (bytes) => {
        if (!bytes) return '0 B';
        const k = 1024;
        const sizes = ['B', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    return (
        <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
            <SheetContent className={'bg-my-surface overflow-auto custom-scrollbar'}>
                {/* Loading State */}
                {isLoading && !isError ? (
                    <Skeleton />
                ) : null}

                {/* Error State */}
                {isError && (
                    <Error error={error} handleRetry={handleRetry} />
                )}

                {/* Data State */}
                {!isLoading && !isError && data && (
                    <>

                        <SheetHeader className={'pb-2 pt-5'}>
                            <SheetTitle>File Details</SheetTitle>
                        </SheetHeader>
                        <div className='w-full px-6 pb-6 space-y-6'>
                            {/* File Preview */}
                            {file?.fileUrl || file?.type?.includes('image') ? (
                                <div className='w-full bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden flex items-center justify-center h-40'>
                                    {file?.fileUrl ? (
                                        <img
                                            src={file?.fileUrl}
                                            alt={file?.name}
                                            className='w-full h-full object-cover'
                                        />
                                    ) : (
                                        <File className='w-16 h-16 text-gray-400' />
                                    )}
                                </div>
                            ) : null}

                            {/* File Name */}
                            <div className='space-y-1'>
                                <p className='text-base font-medium text-text-primary wrap-break-words truncate'>
                                    {file?.name}
                                </p>
                                <p className='text-xs font-light text-text-secondary truncate'>
                                    {file?.createdAt ? `Uploaded on ${formatDate(file.createdAt)}` : 'No additional details available'}
                                </p>
                            </div>

                            {/* FFile actions */}
                            <Card className={'grid grid-cols-4 gap-2 h-20 p-2 bg-my-on-surface'}>
                                <Button variant='ghost' size='lg' className='h-full justify-evenly w-full flex flex-col gap-1 cursor-pointer group hover:bg-my-primary/10!'>
                                    <Download className='size-6 text-text-secondary! mt-1 group-hover:text-my-primary!' />
                                    <span className='group-hover:text-my-primary text-xs font-light text-text-secondary'>Get</span>
                                </Button>
                                <Button variant='ghost' size='lg' className='h-full justify-evenly w-full flex flex-col gap-1 cursor-pointer group hover:bg-my-primary/10!'>
                                    <BiShareAlt className='size-6 text-text-secondary! mt-1 group-hover:text-my-primary!' />
                                    <span className='group-hover:text-my-primary text-xs font-light text-text-secondary'>Share</span>
                                </Button>
                                <Button variant='ghost' size='lg' className='h-full justify-evenly w-full flex flex-col gap-1 cursor-pointer group hover:bg-my-primary/10!'>
                                    <Move className='size-6 text-text-secondary! mt-1 group-hover:text-my-primary!' />
                                    <span className='group-hover:text-my-primary text-xs font-light text-text-secondary'>Move</span>
                                </Button>
                                <Button variant='ghost' size='lg' className='h-full justify-evenly w-full flex flex-col gap-1 cursor-pointer group hover:bg-my-primary/10!'>
                                    <BiSolidTrash className='size-6 text-text-secondary! mt-1 group-hover:text-my-primary!' />
                                    <span className='group-hover:text-my-primary text-xs font-light text-text-secondary'>Trash</span>
                                </Button>

                            </Card>

                            {/* File Details Grid */}
                            <div className='space-y-4'>

                                {/* File Type */}
                                {file?.mimeType && (
                                    <>
                                        <div className='flex items-center gap-3 '>
                                            <div className='flex-1 flex justify-between items-center'>
                                                <p className='text-xs font-light text-text-secondary'>
                                                    File Type
                                                </p>
                                                <p className='text-sm text-text-primary'>
                                                    {file?.mimeType}
                                                </p>
                                            </div>
                                        </div>
                                    </>

                                )}
                                <Separator />

                                {/* Size */}
                                {file?.size && (
                                    <div className='flex items-center gap-3 '>
                                        <div className='flex-1 flex justify-between items-center'>
                                            <p className='text-xs  text-text-secondary'>
                                                Size
                                            </p>
                                            <p className='text-sm font-medium text-text-primary'>
                                                {formatFileSize(file?.size)}
                                            </p>
                                        </div>
                                    </div>
                                )}
                                <Separator />

                                {/* Location */}
                                {file?.folder ? (
                                    <div className='flex items-center gap-3 '>
                                        <div className='flex-1 flex justify-between items-center'>
                                            <p className='text-xs text-text-secondary'>
                                                Location
                                            </p>
                                            <p className='text-sm  text-text-primary'>
                                                {file?.folder?.name || 'root'}
                                            </p>
                                        </div>
                                    </div>
                                ) : (
                                    <div className='flex items-center gap-3 '>
                                        <div className='flex-1 flex justify-between items-center'>
                                            <p className='text-xs text-text-secondary'>
                                                Location
                                            </p>
                                            <p className='text-sm  text-text-primary'>
                                                {'No folder (Root Directory)'}
                                            </p>
                                        </div>
                                    </div>
                                )}

                                <Separator />

                                {/* Last Modified */}
                                {file?.updatedAt && (
                                    <div className='flex items-center gap-3 '>
                                        <div className='flex-1 flex justify-between items-center'>
                                            <p className='text-xs text-text-secondary'>
                                                Last Modified
                                            </p>
                                            <p className='text-sm  text-text-primary'>
                                                {formatDate(file.createdAt) === formatDate(file?.updatedAt) ? 'Not updated yet' : formatDate(file?.updatedAt)}
                                            </p>
                                        </div>
                                    </div>
                                )}


                            </div>

                            {/* File Shares */}
                            <Card className={'bg-my-on-surface/80 shadow-my-surface shadow-lg backdrop-blur-2xl px-4'}>
                                <div className='space-y-2'>
                                    <h4 className='text-text-secondary text-sm font-light leading-tight '>SHARE ACCESS</h4>
                                </div>
                                <div className='flex items-center'>
                                    <div className='-space-x-3.5 flex'>
                                        <Avatar className={'size-12 border-2 border-my-primary'}>
                                            <AvatarImage src={file?.fileUrl} />
                                        </Avatar>
                                        <Avatar className={'size-12 border-2 border-my-primary'}>
                                            <AvatarImage src={file?.fileUrl} />
                                        </Avatar>
                                        <Avatar className={'size-12 border-2 border-my-primary'}>
                                            <AvatarImage src={file?.fileUrl} />
                                        </Avatar>
                                        <Button variant='ghost' className='size-12 z-10 bg-my-on-surface/50 backdrop-blur-2xl hover:bg-my-primary/40 rounded-full border-2 border-dashed border-my-primary flex items-center justify-center text-my-primary hover:border-my-primary-dim hover:text-my-primary-dim transition-colors'>
                                            <span className='text-lg leading-none'><BiPlus className='size-6' /></span>
                                        </Button>
                                    </div>
                                </div>
                                <div className='bg-my-surface p-2 pl-4 rounded-md flex items-center gap-2'>
                                    <span className='flex-1 text-sm truncate'>cloudvault.com/files/{file._id}</span>
                                    <Button variant='ghost' className={'hover:bg-text-secondary/30! cursor-pointer'}>
                                        <Copy className='size-4 text-text-secondary!' />
                                    </Button>
                                </div>
                            </Card>

                        </div>
                    </>
                )}
            </SheetContent>
        </Sheet>
    )
}


export default FileInfo