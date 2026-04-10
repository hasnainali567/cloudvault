import React from 'react'
import ViewToggle from '@/components/Tab'
import Breadcrumb from '@/components/Breadcrumbs'
import FoldersContainer from '@/components/Folder/FoldersContainer'
import { useGetAll } from '@/lib/queries'
import FilesContainer from '@/components/File/FilesContainer'
import Header from '@/components/Header'
import { GRID_CLASSES, MAIN_CONTAINER_CLASSES } from '@/lib/constant'
import { useType } from '@/store/useType'
import ItemsContainer from '@/components/ItemsGrid/ItemsContainer'

const Recents = () => {
  const { type } = useType();
  const { data, isLoading } = useGetAll('/starred')
  const { items } = data && data.pages[0] || []
  return (
    <div className={MAIN_CONTAINER_CLASSES}>
      <Header />
      <Breadcrumb items={[{ key: 'home', label: 'Home', href: '/dashboard' }, { key: 'starred', label: 'Starred', href: '/dashboard/starred' }]} />

      <div className='mt-4 h-full min-h-full'>
        <div className='flex justify-between items-center py-4'>
          <h1 className='text-3xl font-bold text-white '>Favourites</h1>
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
            <FoldersContainer query={'/starred'} emptyMessage='No Starred Folders Yet' />
          }
          {
            type === 'file' && (
              <FilesContainer query={'/starred'} emptyMessage='No Starred Files Yet' />
            )
          }
        </div>
      </div>
    </div>
  )
}

export default Recents