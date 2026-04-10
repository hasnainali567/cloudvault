import React from 'react'
import Breadcrumb from '@/components/Breadcrumbs'
import FoldersContainer from '@/components/Folder/FoldersContainer'
import { useGetAll, useGetFiles, useGetFolders } from '@/lib/queries'
import FilesContainer from '@/components/File/FilesContainer'
import Header from '../components/Header'
import { DROPDOWN_CLASSES, DROPDOWN_ITEM_CLASSES, GRID_CLASSES, MAIN_CONTAINER_CLASSES } from '@/lib/constant'
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Button } from '@/components/ui/button'
import { File, FilePlus, Folder, FolderPlus, Plus } from 'lucide-react'
import { useType } from '@/store/useType'
import ItemsContainer from '@/components/ItemsGrid/ItemsContainer'
import { useSearchParams } from 'react-router-dom'
import NewButton from '@/components/Button/NewButton'
import ViewToggle from '@/components/Tab'

const Home = () => {
  const [searchParams] = useSearchParams();
  const fileId = searchParams.get('fileId')
  const { type } = useType()
  const { data, isLoading } = useGetAll();
  const { items } = data && data.pages[0] || []


  return (
    <div className={MAIN_CONTAINER_CLASSES}>
      <Header />
      <Breadcrumb items={[{ key: 'home', label: 'Home' }]} />

      <div className='mt-4 h-full min-h-full'>
        <div className='flex justify-between items-center '>
          <h1 className='text-3xl font-bold text-white '>My Archives</h1>
          <NewButton />
        </div>
        <ViewToggle />
        <div className={GRID_CLASSES}>

          {
            type === 'all' ? <ItemsContainer items={items} fileId={fileId} isLoading={isLoading} /> : null
          }
          {
            type === 'folder' &&
            <FoldersContainer useQuery={useGetFolders} />
          }
          {
            type === 'file' &&
            <FilesContainer useQuery={useGetFiles} />
          }
        </div>
      </div>
    </div>
  )
}

export default Home