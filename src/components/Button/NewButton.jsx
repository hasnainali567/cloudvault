import { DROPDOWN_CLASSES } from '@/lib/constant'
import React, { useState } from 'react'
import { DropdownMenuTrigger, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenu } from '../ui/dropdown-menu'
import { Button } from '../ui/button'
import { FaFileCirclePlus, FaFolderPlus } from 'react-icons/fa6'
import { Loader2, Plus } from 'lucide-react'
import FileUploader from '../File/Uploader/FileUpload'
import Modal from '../Modal'
import Create from '../Folder/Create'
import { useParams } from 'react-router-dom'
import { useCreateFolder } from '@/lib/mutations'

const NewButton = ({ align = 'end', folders }) => {
    const { id } = useParams()
    const { mutate, isPending } = useCreateFolder(id)
    const [uploadOpen, setUploadOpen] = useState(false)
    const [folderOpen, setFolderOpen] = useState(false)


    const createFile = ({ files, folderId }) => {
        console.log('Creating file with:', { files, folderId })
    }

    const createFolder = (data) => {
        console.log(id);
        
        mutate({name : data.name, parentId : id})
        console.log('Creating folder with name:', data.name)
        setFolderOpen(false)
    }



    return (
        <>
            <DropdownMenu>
                <DropdownMenuTrigger>
                    <Button disabled={isPending} className={'bg-my-primary text-text-primary hover:bg-my-primary/80 cursor-pointer p-6 px-5 flex items-center gap-4'}>
                        {
                            isPending ? <Loader2 className='size-6 animate-spin' /> : <Plus className='size-6' />
                        }
                        <span className='text-lg'>New</span>
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className={DROPDOWN_CLASSES + ' w-48'} align={align}>
                    <DropdownMenuGroup>
                        <DropdownMenuItem onSelect={() => setUploadOpen(true)} className={'cursor-pointer text-text-secondary hover:bg-my-primary/10! p-2 group/create'}>
                            <FaFileCirclePlus className='size-6! text-text-secondary group-hover/create:text-my-primary!' />
                            <span className='text-base w-fit group-hover/create:text-my-primary!'>
                                New File
                            </span>
                        </DropdownMenuItem>
                        <DropdownMenuItem onSelect={() => setFolderOpen(true)} className={'cursor-pointer text-text-secondary hover:bg-my-primary/10! p-2 group/folder'}>
                            <FaFolderPlus className='size-6! text-text-secondary group-hover/folder:text-my-primary!' />
                            <span className='text-base w-fit group-hover/folder:text-my-primary!'>
                                New Folder
                            </span>
                        </DropdownMenuItem>
                    </DropdownMenuGroup>
                </DropdownMenuContent>
            </DropdownMenu>
            <Modal open={uploadOpen} setOpen={setUploadOpen} title={'Upload New Files'} description={'Here you can upload files to your archieve'} >
                <FileUploader
                    folders={folders}
                    onCancel={() => setUploadOpen(false)}
                    onSubmit={({ files, folderId }) => {
                        createFile({ files, folderId: folderId === 'root' ? null : folderId })
                        setUploadOpen(false)
                    }}
                />
            </Modal>
            <Modal open={folderOpen} setOpen={setFolderOpen} title={'Create New Folder'} description={'Create new folder to organize your archieve'}>
                <Create onSubmit={createFolder} />
            </Modal>
        </>
    )
}

export default NewButton