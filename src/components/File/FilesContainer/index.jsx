import React, { useEffect, useMemo, useRef } from 'react'
import ImageItem from '../ImageItem'
import { GRID_CLASSES, OBSERVER_OPTIONS, SKELETON_COUNT } from '@/lib/constant';
import { Skeleton } from '@/components/ui/skeleton';


const FilesContainer = ({ useQuery, emptyMessage = 'No Files Yet!', query = null }) => {
    const { data, hasNextPage, fetchNextPage, isFetchingNextPage, isLoading, isError, isFetchNextPageError, refetch } = useQuery(query);
    const loaderRef = useRef(null)

    const files = useMemo(() =>
        data?.pages.flatMap(page => page.files) ??
        [], [data])

    const skeletons = useMemo(() =>
        Array.from({ length: SKELETON_COUNT }, (_, i) => (
            <Skeleton key={i} className=' rounded-xl h-50' />
        )),
        []
    )

    useEffect(() => {
        if (!loaderRef.current) return

        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting && hasNextPage && !isFetchingNextPage && !isError && !isFetchNextPageError) {
                fetchNextPage()
            }
        }, OBSERVER_OPTIONS)

        observer.observe(loaderRef.current)

        return () => {
            observer.disconnect()
        }
    }, [hasNextPage, isFetchingNextPage, fetchNextPage, isError, isFetchNextPageError])

    return (
        <>
            <div className={GRID_CLASSES}>
                {!isLoading && !isError && files.length === 0 &&
                    <p className='text-center text-muted-foreground text-sm py-4 col-span-full h-40 content-center'>{emptyMessage}</p>
                }

                {files.map((file) => (
                    <ImageItem key={file._id} file={file} />
                ))}

                {isLoading && skeletons}
                {isFetchingNextPage && skeletons}

                {!hasNextPage && files.length > 0 && (
                    <p className='text-center text-muted-foreground text-sm py-4 col-span-full h-40 content-center'>You have all catched up</p>
                )}

                {isFetchNextPageError && (
                    <p className='text-center text-muted-foreground text-sm py-4 col-span-full h-40 content-center'>Error Fetching more files</p>
                )}

                {isError && (
                    <p className='text-center text-muted-foreground text-sm py-4 col-span-full h-40 content-center'>Error Fetching files</p>
                )}
            </div>

            {/* Sentinel - triggers next page when visible */}
            <div ref={loaderRef} className='h-4' />

        </>
    )
}

export default React.memo(FilesContainer)