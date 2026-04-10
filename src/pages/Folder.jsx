import React from 'react'
import Breadcrumb from '@/components/Breadcrumbs'
import { Navigate, useLocation, useSearchParams } from 'react-router-dom'
import { useGetFolder } from '@/lib/queries'
import ItemsContainer from '@/components/ItemsGrid/ItemsContainer'
import { GRID_CLASSES, MAIN_CONTAINER_CLASSES } from '@/lib/constant'
import { Loader2, RotateCcwIcon } from 'lucide-react'
import Header from '@/components/Header'
import NewButton from '@/components/Button/NewButton'

const Folder = () => {
    const [searchParams] = useSearchParams()
    const fileId = searchParams.get('fileId');
    const location = useLocation()
    const folderId = location.pathname.split('/').slice(-1)[0]
    const { data, isError, isLoading } = useGetFolder(folderId);
    const { folder } = data || {}

    const breadcrumbItems = [
        { key: 'home', label: 'Home', href: '/dashboard' },
        ...(data && data?.breadcrumb?.map(crumb => ({
            key: crumb._id,
            label: crumb.name,
            href: `/dashboard/folders/${crumb._id}`
        })) || []),
    ].flat()

    if (!folderId) {
        return <Navigate to={'/dashboard'} replace />
    }

    if (isError) {
        console.log(isError);
        return null
    }


    return (
        <div className={MAIN_CONTAINER_CLASSES}>
            <Header />
            <Breadcrumb items={breadcrumbItems} extra={isLoading ? <Loader2 className='animate-spin size-2' /> : isError && !isLoading ? <RotateCcwIcon className='text-red! size-2' /> : null} />

            {!isError && folder && (
                <div className='mt-4 h-full min-h-full'>
                    <div className='w-full flex justify-between items-center'>
                        <div className='flex flex-col gap-2'>
                            <h1 className='text-3xl font-bold text-text-primary '>{folder.name}</h1>
                            <p className='text-sm text-text-secondary'>
                                {data?.items.length} Items
                            </p>
                        </div>
                        <NewButton folders={[folder]} />
                    </div>
                    <div className={` ${GRID_CLASSES}`}>
                        <ItemsContainer items={data?.items} fileId={fileId} />
                    </div>
                </div>
            )}
        </div>
    )
}

export default Folder