import React from 'react'
import ViewToggle from '@/components/Tab'
import Breadcrumb from '@/components/Breadcrumbs'
import FoldersContainer from '@/components/Folder/FoldersContainer'
import { useGetAll } from '@/lib/queries'
import FilesContainer from '@/components/File/FilesContainer'
import { useType } from '@/store/useType'
import ItemsContainer from '@/components/ItemsGrid/ItemsContainer'
import Header from '@/components/Header'
import { GRID_CLASSES } from '@/lib/constant'

const Recents = () => {
  const { type } = useType();
  const { data, isLoading } = useGetAll('trash');

  const { items } = data && data.pages[0] || [];


  return (
    <div className='w-full h-full px-2 md:px-6 flex flex-col overflow-hidden'>
      <Header />
      <Breadcrumb items={[{ key: 'home', label: 'Home', href: '/dashboard' }, { key: 'trashed', label: 'Trashed', href: '/dashboard/trashed' }]} />

      <div className='mt-4 h-full min-h-full'>
        <div className='flex justify-between items-center py-4'>
          <h1 className='text-3xl font-bold text-white '>Trashed Items</h1>
        </div>
        <ViewToggle />
        <div className={GRID_CLASSES}>
          {
            type === 'all' && (
              <ItemsContainer items={items} isLoading={isLoading} />
            )
          }
          {
            type === 'folder' &&
            <FoldersContainer query={'/trashed'} emptyMessage='No Trashed Folders Yet' />
          }
          {
            type === 'file' && (
              <FilesContainer query={'/trashed'} emptyMessage='No Trashed Files Yet' />
            )
          }
        </div>
      </div>
    </div>
  )
}

export default Recents