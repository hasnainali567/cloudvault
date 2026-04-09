import React from 'react'
import { Tabs, TabsList, TabsTrigger } from '../ui/tabs'
import { File, Folder, Image } from 'lucide-react'
import { Card } from '../ui/card'

const ViewToggle = ({ type, setType }) => {
    return (
        <Tabs value={type} onValueChange={(value) => setType(value)}>
            <TabsList className='h-fit gap-1 px-2 py-10 bg-my-primary/20'>
                {/* <Card >
                    <div>
                        Sort By:
                    </div>
                </Card> */}
                <TabsTrigger value='folder' className='data-[state=active]:bg-blue cursor-pointer h-16 w-16 group flex flex-col gap-1'>
                    <Folder className='size-8 shrink-0 text-text-secondary group-data-[state=active]:text-my-primary' />
                    <span className='group-data-[state=active]:text-my-primary text-text-secondary'>
                        Folders
                    </span>
                </TabsTrigger>
                <TabsTrigger value='image' className='data-[state=active]:bg-my-surface/50 backdrop-blur-2xl cursor-pointer h-16 w-16 group flex flex-col gap-1'>
                    <File className='size-8 shrink-0 text-text-secondary group-data-[state=active]:text-my-primary' />
                    <span className='group-data-[state=active]:text-my-primary text-text-secondary'>
                        Files
                    </span>
                </TabsTrigger>
            </TabsList>
        </Tabs>
    )
}

export default ViewToggle