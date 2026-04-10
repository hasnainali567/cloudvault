import { useMutation, useQueryClient } from "@tanstack/react-query"
import api from "./axios"

export const useCreateFolder = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: async ({ name, parentId = '', color = 'purple' }) => {
            console.log({ name, parentId, color });

            const res = await api.post('/api/folders', { name, ...(parentId && { parentId }), color })
            if (res.status !== 201) throw new Error('Failed to create folder')
            return res.data?.data
        },
        // onMutate: async ({ name, parent }) => {
        //     // Cancel any outgoing refetches
        //     await queryClient.cancelQueries({ queryKey: ['folders', 'sidebar'] })

        //     // Snapshot previous value
        //     const previousFolders = queryClient.getQueryData(['folders', 'sidebar'])

        //     // Optimistically add the new folder
        //     queryClient.setQueryData(['folders', 'sidebar'], (old) => {
        //         const optimisticFolder = {
        //             _id: `temp-${Date.now()}`,
        //             name,
        //             parent: parent || null,
        //             hasChildren: false,
        //             isOptimistic: true,
        //         }
        //         return {
        //             ...old,
        //             folders: [...(old?.folders || []), optimisticFolder]
        //         }
        //     })

        //     return { previousFolders }
        // },
        // onError: (err, variables, context) => {
        //     // Rollback on error
        //     queryClient.setQueryData(['folders', 'sidebar'], context.previousFolders)
        // },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['folders'], refetchType: 'all' })
            queryClient.invalidateQueries({ queryKey: ['folder'], refetchType: 'all' })
            queryClient.invalidateQueries({ queryKey: ['files'], refetchType: 'all' })
            queryClient.invalidateQueries({ queryKey: ['all'], refetchType: 'all' })
        }
    })
}

export const useCreateFile = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: async ({ files }) => {
            const formData = new FormData()
            files.forEach((file) => formData.append('files', file))

            const res = await api.post('/api/files', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            })
            if (res.status !== 201) throw new Error('Failed to upload files')
            return res.data?.data
        },
        onMutate: async ({ files }) => {
            await queryClient.cancelQueries({ queryKey: ['files'] })

            const previousFiles = queryClient.getQueryData(['files'])

            // Optimistically add files with temp ids
            queryClient.setQueryData(['files'], (old) => {
                const optimisticFiles = files.map((file) => ({
                    _id: `temp-${Date.now()}-${file.name}`,
                    name: file.name,
                    size: file.size,
                    isOptimistic: true,
                }))

                if (!old?.pages) return old

                return {
                    ...old,
                    pages: old.pages.map((page, index) =>
                        index === 0
                            ? { ...page, files: [...optimisticFiles, ...(page.files || [])] }
                            : page
                    )
                }
            })

            return { previousFiles }
        },
        onError: (err, variables, context) => {
            queryClient.setQueryData(['files'], context.previousFiles)
        },
        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: ['files'] })
        }
    })
}

export const useTrashFile = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: async (fileId) => {
            const res = await api.patch(`/api/files/${fileId}/trash`)
            if (res.status !== 200) throw new Error('Failed to trash file')
            return res.data?.data
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['files'], refetchType: 'all' })
            queryClient.invalidateQueries({ queryKey: ['all'], refetchType: 'all' })
        }
    })
}

export const useDeleteFile = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: async (fileId) => {
            const res = await api.delete(`/api/files/${fileId}`)
            if (res.status !== 200) throw new Error('Failed to delete file')
            return res.data?.data
        },
        onSuccess: () => {
            queryClient.removeQueries({ queryKey: ['files'] })
            queryClient.removeQueries({ queryKey: ['all'] })
        }
    })
}

export const useStarFile = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: async (fileId) => {
            const res = await api.patch(`/api/files/${fileId}/star`)
            if (res.status !== 200) throw new Error('Failed to star file')
            return res.data?.data
        },
        onSuccess: () => {
            queryClient.removeQueries({ queryKey: ['files'] })
            queryClient.removeQueries({ queryKey: ['all'] })
        }
    })
}