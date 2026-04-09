import React, { Suspense, lazy, useEffect, useState } from 'react'
import { Skeleton } from '../ui/skeleton'
import { Progress } from '../ui/progress';

const FoldersContainer = lazy(() => import('../Folder/FoldersContainer'));
const FilesContainer = lazy(() => import('../File/FilesContainer'));

const ItemsGrid = ({ type = 'folder' }) => {

    const [progress, setProgress] = useState(10)

    useEffect(() => {
        let interval = setTimeout(()=> {
            setProgress(70)
        }, 3000)
        
        return () => {
            clearTimeout(interval);
        }
    }, [])

    return (
        <Suspense fallback={
            <Progress value={progress} />
        }>
            {
                type === 'folder' ?
                    <FoldersContainer />
                    : <FilesContainer />
            }

        </Suspense>
    )
}

export default ItemsGrid