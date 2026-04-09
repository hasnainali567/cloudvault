import React from 'react'
import ViewToggle from '@/components/Tab'
import Breadcrumb from '@/components/Breadcrumbs'
import FoldersContainer from '@/components/Folder/FoldersContainer'
import { useGetFiles, useGetFolders } from '@/lib/queries'
import FilesContainer from '@/components/File/FilesContainer'
import Header from '../components/Header'

const Home = () => {
  const [type, setType] = React.useState('folder')
  return (
    <div className='w-full h-full pr-4 flex flex-col overflow-hidden relative'>
      <Header />
      <Breadcrumb items={[{key : 'home', label : 'Home'}]} />

      <div className='mt-4 h-full min-h-full'>
        <div className='flex justify-between items-center '>
          <h1 className='text-3xl font-bold text-white '>My Archives</h1>
          <ViewToggle setType={setType} type={type} />
        </div>
        <div className='min-h-full max-h-full h-full'>
          {
            type === 'folder' ? (
              <FoldersContainer useQuery={useGetFolders}  />
            ) : (
              <FilesContainer useQuery={useGetFiles} />
            )
          }
        </div>
      </div>
    </div>
  )
}

export default Home