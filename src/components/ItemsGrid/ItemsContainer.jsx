import React, { useEffect, useMemo, useRef } from 'react'
import ImageItem from '../File/ImageItem';
import FolderItem from '../Folder/FolderItem';
import { Skeleton } from '../ui/skeleton';

const ItemsContainer = ({ items = [], fileId, isLoading }) => {
    const fileIdRef = useRef(null);

    useEffect(() => {
        if (fileIdRef.current) {
            fileIdRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' })
        }
    }, [fileIdRef, items])

    const skeleton = useMemo(() => {
        return (
            Array.from({ length: 8 }).map((_, index) => (
                <Skeleton key={index} className={'bg-my-primary/10'} />
            ))
        )
    }, [])

    if (isLoading) {
        return skeleton
    }

    return (
        !isLoading && items.map((item) => item.type === 'file' ? <ImageItem file={item} isHighlighted={item._id === fileId} /> : <FolderItem folder={item} />)
    )
}

export default ItemsContainer