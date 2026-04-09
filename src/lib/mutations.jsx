import { useMutation, useQueryClient } from "@tanstack/react-query"
import api from "./axios"

export const useCreateFolder = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: async ({ name, parent }) => {
            const res = await api.post('/api/folders', { name, parent })
            if (res.status !== 201) throw new Error('Failed to create folder')
            return res.data?.data
        },
        onMutate: async ({ name, parent }) => {
            // Cancel any outgoing refetches
            await queryClient.cancelQueries({ queryKey: ['folders', 'sidebar'] })

            // Snapshot previous value
            const previousFolders = queryClient.getQueryData(['folders', 'sidebar'])

            // Optimistically add the new folder
            queryClient.setQueryData(['folders', 'sidebar'], (old) => {
                const optimisticFolder = {
                    _id: `temp-${Date.now()}`,
                    name,
                    parent: parent || null,
                    hasChildren: false,
                    isOptimistic: true,
                }
                return {
                    ...old,
                    folders: [...(old?.folders || []), optimisticFolder]
                }
            })

            return { previousFolders }
        },
        onError: (err, variables, context) => {
            // Rollback on error
            queryClient.setQueryData(['folders', 'sidebar'], context.previousFolders)
        },
        onSettled: () => {
            // Always refetch after error or success
            queryClient.invalidateQueries({ queryKey: ['folders'] })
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