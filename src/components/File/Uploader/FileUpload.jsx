import { useForm } from 'react-hook-form'
import { Upload, X, FileText, Image, Film, Music, Archive } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { DialogClose, DialogFooter } from '@/components/ui/dialog'
import { useDropzone } from 'react-dropzone'
import { FaFolderPlus } from 'react-icons/fa6'

// ---- Utils ----
const formatBytes = (bytes) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

const getFileIcon = (type) => {
    if (type.startsWith('image/')) return <Image className='size-8 text-my-primary' />
    if (type.startsWith('video/')) return <Film className='size-8 text-my-primary' />
    if (type.startsWith('audio/')) return <Music className='size-8 text-my-primary' />
    if (type.includes('zip') || type.includes('rar')) return <Archive className='size-8 text-my-primary' />
    return <FileText className='size-8 text-my-primary' />
}

// ---- File Preview Item ----
const FileItem = ({ file, onRemove }) => (
    <div className='flex items-center gap-3 px-3 py-2 rounded-md border bg-my-on-surface group/item'>
        <span className='shrink-0'>{getFileIcon(file.type)}</span>
        <div className='flex-1 min-w-0 text-text-secondary'>
            <p className='text-sm truncate'>{file.name}</p>
            <p className='text-xs text-text-secondary/70'>{formatBytes(file.size)}</p>
        </div>
        <button
            type='button'
            onClick={() => onRemove(file.name)}
            className='shrink-0 text-text-secondary hover:text-my-primary-dim cursor-pointer transform transition-colors'
        >
            <X size={28} />
        </button>
    </div>
)

// ---- Main Component ----
const FileUploader = ({ folders = [], onSubmit, onCancel }) => {
    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        accept: {
            'image/*': [],
            'video/*': [],
            'audio/*': [],
            'application/zip': [],
            'application/x-rar-compressed': [],
            'text/plain': [],
            'application/pdf': [],
        },
        onDrop: (acceptedFiles) => {
            setValue('files', acceptedFiles, { shouldValidate: true })
        }
    })

    const { handleSubmit, setValue, watch, formState: { errors } } = useForm({
        defaultValues: {
            files: [],
            folderId: '',
        }
    })

    const files = watch('files')

    const removeFile = (fileName) => {
        const updatedFiles = files.filter(file => file.name !== fileName)
        setValue('files', updatedFiles, { shouldValidate: true })
    }

    // ... rest of logic stays same

    return (
        <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-4'>

            {/* Dropzone */}
            <div className='flex flex-col gap-2'>
                <label className='text-sm font-medium text-text-secondary uppercase'>Files</label>
                <div
                    {...getRootProps()}
                    className={`border-2 border-dashed rounded-lg px-6 py-10 text-center cursor-pointer transition-colors ${isDragActive
                        ? 'border-my-primary bg-my-primary/5'
                        : 'border-text-secondary hover:border-my-primary/50 hover:bg-my-on-surface'
                        }`}
                >
                    <input {...getInputProps()} />
                    <Upload size={28} className='mx-auto mb-3 text-muted-foreground' />
                    {isDragActive ? (
                        <p className='text-sm text-my-primary'>Drop files here...</p>
                    ) : (
                        <>
                            <p className='text-sm font-medium'>Drag & drop files here</p>
                            <p className='text-xs text-muted-foreground mt-1'>or click to browse</p>
                        </>
                    )}
                </div>
                {errors.files && (
                    <p className='text-sm text-destructive'>{errors.files.message}</p>
                )}
            </div>

            {/* File List */}
            {files.length > 0 && (
                <div className='flex flex-col gap-2 max-h-48 overflow-y-auto pr-1'>
                    {files.map((file) => (
                        <FileItem key={file.name} file={file} onRemove={removeFile} />
                    ))}
                </div>
            )}

            <DialogFooter>
                <DialogClose className={'w-full'}>
                    <Button type='button' variant='ghost' className={' hover:bg-my-primary/5 cursor-pointer h-full py-2 w-full text-base text-text-primary'} >Cancel</Button>
                </DialogClose>
                <Button type='submit' disabled={files.length < 1} className={'bg-my-primary hover:bg-my-primary-dim cursor-pointer h-fit p-2 px-4 flex items-center gap-2 '}>
                    <FaFolderPlus className='size-6 text-text-primary' />
                    <span className='text-base text-text-primary'>
                        {files.length > 1 ? 'Upload files' : 'Upload File'}
                    </span>
                </Button>
            </DialogFooter>



        </form>
    )
}

export default FileUploader