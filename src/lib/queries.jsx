import { useInfiniteQuery, useQuery } from '@tanstack/react-query'
import api from './axios'

const LIMIT = 20


export const useGetFiles = (filter) => {
    const url = filter ? `/api/files/${filter}` : '/api/files';

    const query = useInfiniteQuery({
        queryKey: ['files', filter],
        queryFn: async ({ pageParam = 0 }) => {
            const res = await api.get(`${url}?skip=${pageParam}&limit=${LIMIT}`)

            if (res.status !== 200) {
                throw new Error('Failed to fetch files')
            }

            return res.data?.data
        },
        getNextPageParam: (lastPage) => {
            return lastPage.hasMore ? lastPage.nextSkip : undefined
        },
        staleTime: 1000 * 60 * 5, // 5 minutes
    })

    return query
}

export const useGetFolders = (filter) => {
    const url = filter ? `/api/folders/${filter}` : '/api/folders';

    const query = useInfiniteQuery({
        queryKey: ['folders', filter],
        queryFn: async ({ pageParam = 0 }) => {
            const res = await api.get(`${url}?skip=${pageParam}&limit=${LIMIT}`)


            if (res.status !== 200) {
                throw new Error('Failed to fetch folders')
            }

            return res.data?.data
        },
        getNextPageParam: (lastPage) => {
            return lastPage?.hasMore ? lastPage?.nextSkip : undefined
        },
        staleTime: 1000 * 60 * 5, // 5 minutes
        gcTime: 1000 * 60 * 10, // Cache for 10 minutes
    })

    return query
}

export const useGetAll = (filter) => {
    const url = filter ? `/api/all/${filter}` : '/api/all';

    const query = useInfiniteQuery({
        queryKey: ['all', filter],
        queryFn: async ({ pageParam = 0 }) => {
            const res = await api.get(`${url}?skip=${pageParam}&limit=${LIMIT}`)

            if (res.status !== 200) {
                throw new Error('Failed to fetch all')
            }

            return res.data?.data;
        },
        getNextPageParam: (lastPage) => {
            return lastPage?.hasMore ? lastPage?.nextSkip : undefined
        },
        staleTime: 1000 * 60 * 5, // 5 minutes
        gcTime: 1000 * 60 * 10, // Cache for 10 minutes
    })

    return query

}


export const useGetFileDetails = (fileId) => {

    return useQuery({
        queryKey: ['fileDetails', fileId],
        queryFn: async () => {
            const res = await api.get(`/api/files/${fileId}/info`)
            if (res.status !== 200) {
                throw new Error('Failed to fetch file details')
            }
            return res.data.data
        },
        enabled: !!fileId,
        staleTime: 1000 * 60 * 60,
        gcTime: 1000 * 60 * 10, // Cache for 10 minutes
    })
}


export const useGetSidebarFolders = () => {

    const query = useQuery({
        queryKey: ['folders', 'sidebar'],
        queryFn: async () => {
            const res = await api.get(`/api/folders/sidebar`)

            if (res.status !== 200) {
                throw new Error('Failed to fetch folders')
            }

            return res.data?.data
        },
        staleTime: 1000 * 60 * 5, // 5 minutes
        gcTime: 1000 * 60 * 10, // Cache for 10 minutes
    })

    return query;
}
export const useGetSidebarFoldersChildren = (folderId) => {

    const query = useQuery({
        queryKey: ['folders', 'sidebar', folderId],
        queryFn: async () => {
            const res = await api.get(`/api/folders/${folderId}/children`)

            if (res.status !== 200) {
                throw new Error('Failed to fetch folders')
            }

            return res.data?.data
        },
        staleTime: 1000 * 60 * 5, // 5 minutes
        gcTime: 1000 * 60 * 10, // Cache for 10 minutes
    })

    return query;
}

export const useGetFolder = (folderId) => {
    return useQuery({
        queryKey: ['folder', folderId],
        queryFn: async () => {
            const res = await api.get(`/api/folders/${folderId}`)
            if (res.status !== 200) {
                throw new Error('Failed to fetch folder details')
            }

            return res.data.data
        },
        enabled: !!folderId,
        staleTime: 1000 * 60 * 60, // Cache for 1 hour
        gcTime: 1000 * 60 * 10, // Cache for 10 minutes
    })
}




