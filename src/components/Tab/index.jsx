import React from 'react'
import { Tabs, TabsList, TabsTrigger } from '../ui/tabs'
import { AppWindowIcon, CodeIcon, File, Folder, Image } from 'lucide-react'
import { Card } from '../ui/card'
import { useType } from '@/store/useType'

const ViewToggle = () => {
    const { type, setType } = useType()

    const tabs = [
        {
            value: 'all',
            icon: <AppWindowIcon className='size-6' />,
            label: 'All'
        },
        {
            value: 'folder',
            icon: <Folder className='size-6'/>,
            label: 'Folder'
        },
        {
            value: 'file',
            icon: <File className='size-6'/>,
            label: 'File'
        }
    ]

    return (
        <Tabs defaultValue="preview" value={type} onValueChange={(value) => setType(value)}>
            <TabsList className='h-full py-6 px-2 gap-1 bg-my-surface mt-4'>
                {tabs.map((tab) => (
                    <TabsTrigger key={tab.value} value={tab.value} className={'cursor-pointer py-4 px-4  data-[state=active]:bg-my-primary/10! data-[state=active]:text-my-primary! data-[state=active]:border-transparent! text-text-secondary! flex items-center gap-2'}>
                        {tab.icon}
                        <span className='text-sm'>
                        {tab.label}
                        </span>
                    </TabsTrigger>
                ))}
            </TabsList>
        </Tabs>
    )
}

export default ViewToggle