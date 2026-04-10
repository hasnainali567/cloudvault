import { SheetContent, SheetHeader } from '@/components/ui/sheet'
import { Skeleton as SkeletonLoader } from '@/components/ui/skeleton'
import React from 'react'

const Skeleton = () => {
    return (
        <>
            <SheetHeader>
                <div className='space-y-2'>
                    <SkeletonLoader className={'w-1/2 h-4 bg-my-on-surface'} />
                </div>
            </SheetHeader>
            <div className='w-full h-full px-6 pb-6 space-y-6'>
                <div className='space-y-2'>
                    <SkeletonLoader className={'w-full h-40 mb-4 bg-my-on-surface'} />
                    <SkeletonLoader className={'w-3/4 h-6 bg-my-on-surface'} />
                    <SkeletonLoader className={'w-3/5 h-4 bg-my-on-surface '} />
                </div>
                <SkeletonLoader className={'w-full h-20 bg-my-on-surface'} />
                <div className='space-y-2.5'>
                    <SkeletonLoader className={'w-full h-8 bg-my-on-surface '} />
                    <SkeletonLoader className={'w-full h-8 bg-my-on-surface '} />
                    <SkeletonLoader className={'w-full h-8 bg-my-on-surface '} />
                </div>
                <SkeletonLoader className={'w-full h-40 bg-my-on-surface'} />
            </div>
        </>
    )
}

export default Skeleton