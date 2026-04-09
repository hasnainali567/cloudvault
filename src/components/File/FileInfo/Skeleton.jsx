import { SheetContent, SheetHeader } from '@/components/ui/sheet'
import { Skeleton as SkeletonLoader } from '@/components/ui/skeleton'
import React from 'react'

const Skeleton = () => {
    return (
        <SheetContent>          
            <SheetHeader>
                <div className='space-y-2'>
                    <SkeletonLoader className={'w-1/2 h-4'} />
                </div>
            </SheetHeader>
            <div className='w-full h-full px-6 pb-6 space-y-6'>
                <div className='space-y-2'>
                    <SkeletonLoader className={'w-full h-40 mb-4'} />
                    <SkeletonLoader className={'w-3/4 h-6'} />
                    <SkeletonLoader className={'w-3/5 h-4 '} />
                </div>
                <SkeletonLoader className={'w-full h-20'} />
                <div className='space-y-2.5'>
                    <SkeletonLoader className={'w-full h-8 '} />
                    <SkeletonLoader className={'w-full h-8 '} />
                    <SkeletonLoader className={'w-full h-8 '} />
                </div>
                <SkeletonLoader className={'w-full h-40'} />
            </div>
        </SheetContent>
    )
}

export default Skeleton