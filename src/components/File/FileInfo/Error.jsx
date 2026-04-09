import { Button } from '@/components/ui/button'
import { SheetContent } from '@/components/ui/sheet'
import { AlertCircle, RefreshCw } from 'lucide-react'
import React from 'react'

const Error = ({error, handleRetry}) => {
    return (
        <SheetContent className='flex flex-col items-center justify-center bg-my-surface'>
            <div className='flex flex-col items-center justify-center text-center space-y-6 py-12'>
                <div className='bg-red-50 dark:bg-red-950 rounded-full p-6'>
                    <AlertCircle className='w-16 h-16 text-red-500' />
                </div>
                <div className='space-y-2'>
                    <h2 className='text-2xl font-bold text-gray-900 dark:text-gray-100'>
                        Failed to Load File Details
                    </h2>
                    <p className='text-gray-600 dark:text-gray-400'>
                        {error?.message || 'An error occurred while fetching file information.'}
                    </p>
                </div>
                <Button
                    onClick={handleRetry}
                    className='mt-6 gap-2'
                    size='lg'
                >
                    <RefreshCw className='w-5 h-5' />
                    Retry
                </Button>
            </div>
        </SheetContent>
    )
}

export default Error