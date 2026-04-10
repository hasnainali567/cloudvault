import React from 'react'
import ViewToggle from '@/components/Tab'
import Breadcrumb from '@/components/Breadcrumbs'
import FoldersContainer from '@/components/Folder/FoldersContainer'
import { useGetAll } from '@/lib/queries'
import FilesContainer from '@/components/File/FilesContainer'
import { useType } from '@/store/useType'
import { GRID_CLASSES, MAIN_CONTAINER_CLASSES } from '@/lib/constant'
import Header from '@/components/Header'
import ItemsContainer from '@/components/ItemsGrid/ItemsContainer'

const Recents = () => {
  const { type } = useType();
  const { data, isLoading } = useGetAll('/recent');
  const { items } = data && data.pages[0] || []

  return (
    <div className={MAIN_CONTAINER_CLASSES}>
      <Header />
      <Breadcrumb items={[{ key: 'home', label: 'Home', href: '/dashboard' }, { key: 'recents', label: 'Recents', href: '/dashboard/recent' }]} />

      <div className='mt-4 h-full min-h-full'>
        <div className='flex flex-col justify-between py-4'>
          <p className='text-my-primary text-sm'>
            ACCESSED LATELY
          </p>
          <h1 className='text-3xl font-bold text-white '>Recent Activity</h1>
        </div>
        <ViewToggle />
        <div className={GRID_CLASSES}>
          {
            type === 'all' ? <ItemsContainer items={items} isLoading={isLoading} /> : null
          }
          {
            type === 'folder' && (
              <FoldersContainer query={'/recent'} emptyMessage='No Recent Folders Yet' />
            )}
          {
            type === 'file' && (
              <FilesContainer query={'/recent'} emptyMessage='No Recent Files Yet' />
            )
          }
        </div>
      </div>
    </div>
  )
}

export default Recents