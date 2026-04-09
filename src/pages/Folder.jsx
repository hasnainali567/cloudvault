import React from 'react'
import Breadcrumb from '@/components/Breadcrumbs'
import { Navigate, useLocation } from 'react-router-dom'
import { useGetFolder } from '@/lib/queries'
import ItemsContainer from '@/components/ItemsGrid/ItemsContainer'
import { GRID_CLASSES } from '@/lib/constant'
import { Loader2, RotateCcwIcon } from 'lucide-react'
import Header from '@/components/Header'

const Folder = () => {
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

    console.log(data)
    console.log(folder)

    if (!folderId) {
        return <Navigate to={'/dashboard'} replace />
    }

    if (isError) {
        console.log(isError);
        return null
    }


    return (
        <div className='w-full h-full pr-4 flex flex-col overflow-hidden'>
            <Header />
            <Breadcrumb items={breadcrumbItems} >
                {isLoading && <Loader2 className='animate-spin size-2' />}
                {isError && isLoading && <RotateCcwIcon className='text-red! size-2' />}
            </Breadcrumb>

            {!isError && folder && (
                <div className='mt-4 h-full min-h-full'>
                    <div className='flex flex-col gap-2 py-4'>
                        <h1 className='text-3xl font-bold text-white '>{folder.name}</h1>
                        <p className='text-sm text-muted-foreground'>
                            {data?.items.length} Items
                        </p>
                    </div>
                    <div className={`min-h-full max-h-full h-full ${GRID_CLASSES}`}>
                        <ItemsContainer items={data?.items} />
                    </div>
                </div>
            )}
        </div>
    )
}

export default Folder