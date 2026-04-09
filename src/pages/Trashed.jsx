import ItemsGrid from '@/components/ItemsGrid'
import React from 'react'
import ViewToggle from '@/components/Tab'
import Breadcrumb from '@/components/Breadcrumbs'
import FoldersContainer from '@/components/Folder/FoldersContainer'
import { useGetFiles, useGetFolders } from '@/lib/queries'
import FilesContainer from '@/components/File/FilesContainer'

const Recents = () => {
  const [type, setType] = React.useState('folder')
  return (
    <div className='w-full h-full p-2 md:p-6 flex flex-col overflow-hidden'>
      <Breadcrumb items={[{key : 'home', label : 'Home', href : '/dashboard'}, {key : 'trashed', label : 'Trashed', href : '/dashboard/trashed'}]} />

      <div className='mt-4 h-full min-h-full'>
        <div className='flex justify-between items-center py-4'>
          <h1 className='text-3xl font-bold text-white '>Trashed Items</h1>
          <ViewToggle setType={setType} type={type} />
        </div>
        <div className='min-h-full max-h-full h-full'>
          {
            type === 'folder' ? (
              <FoldersContainer useQuery={useGetFolders} query={'/trashed'} emptyMessage='No Trashed Folders Yet'  />
            ) : (
              <FilesContainer useQuery={useGetFiles} query={'/trashed'} emptyMessage='No Trashed Files Yet' />
            )
          }
        </div>
      </div>
    </div>
  )
}

export default Recents