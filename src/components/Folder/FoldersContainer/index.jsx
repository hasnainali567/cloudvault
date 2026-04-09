import React, { useEffect, useMemo, useRef } from 'react'
import FolderItem from '../FolderItem'
import { Skeleton } from '@/components/ui/skeleton'
import { GRID_CLASSES, OBSERVER_OPTIONS, SKELETON_COUNT } from '@/lib/constant'





const FoldersContainer = ({useQuery, emptyMessage = 'No Folders Yet!', query}) => {

  const { data, hasNextPage, isFetchingNextPage, isLoading, isError, fetchNextPage } = useQuery(query);
  const { pages } = data || [];


  const loaderRef = useRef(null);

  const skeletons = useMemo(() =>
    Array.from({ length: SKELETON_COUNT }, (_, i) => (
      <Skeleton key={i} className='animate-pulse bg-gray-200/20 rounded-xl h-40' />
    )),
    []
  )

  useEffect(() => {
    if (!loaderRef.current) return

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && hasNextPage && !isFetchingNextPage) {
        fetchNextPage()
      }
    }, OBSERVER_OPTIONS)

    observer.observe(loaderRef.current)

    return () => {
      observer.disconnect()
    }
  }, [hasNextPage, isFetchingNextPage, fetchNextPage])

  const folders = useMemo(() => pages && pages.length > 0 && pages?.flatMap((page) => page.folders) || [], [pages])


  return (
    <>
      <div className={GRID_CLASSES}>
        {!isLoading && !isError && folders.length === 0 &&
          <p className='text-center text-muted-foreground text-sm py-4 col-span-full h-40 content-center'>{emptyMessage}</p>
        }

        {folders.map((folder) => (
          <FolderItem key={folder?._id} folder={folder} />
        ))}

        {isLoading && skeletons}
        {isFetchingNextPage && skeletons}

        {!hasNextPage && folders.length > 0 && (
          <p className='text-center text-muted-foreground text-sm py-4 col-span-full h-40 content-center'>No more folders</p>
        )}

        {isError && (
          <p className='text-center text-muted-foreground text-sm py-4 col-span-full h-40 content-center'>Error fetching folders</p>
        )}
      </div>

      {/* Sentinel - triggers next page when visible */}
      <div ref={loaderRef} className='h-4' />
    </>
  )
}

export default React.memo(FoldersContainer)