import { useQuery } from '@tanstack/react-query'
import { useState, useRef, useEffect } from 'react'
import { Folder, FileText, Search, X, ArrowRight, ChevronRight } from 'lucide-react'
import api from '@/lib/axios'
import { InputGroup, InputGroupAddon, InputGroupInput } from '../ui/input-group'
import { Button } from '../ui/button'
import { FaArrowRight } from 'react-icons/fa6'
import { Link } from 'react-router-dom'

const useSearch = (query) => {
    return useQuery({
        queryKey: ['search', query],
        queryFn: async () => {
            const res = await api.get(`/api/search?query=${encodeURIComponent(query)}`)
            if (res.status !== 200) throw new Error('Search failed')
            return res.data?.data
        },
        enabled: !!query.trim(),  // only run when query is not empty
        staleTime: 1000 * 30,     // cache results for 30 seconds
    })
}

const SearchInput = () => {
    const [query, setQuery] = useState('')
    const [debouncedQuery, setDebouncedQuery] = useState('')
    const [isOpen, setIsOpen] = useState(false)
    const debounceRef = useRef(null)
    const containerRef = useRef(null)

    const { data, isLoading } = useSearch(debouncedQuery);
    const results = data?.results || []


    useEffect(() => {
        const handleClickOutside = (e) => {
            if (containerRef.current && !containerRef.current.contains(e.target)) {
                setIsOpen(false)
            }
        }
        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [])

    const handleChange = (e) => {
        const value = e.target.value
        setQuery(value)

        clearTimeout(debounceRef.current)

        if (!value.trim()) {
            setDebouncedQuery('')
            setIsOpen(false)
            return
        }

        debounceRef.current = setTimeout(() => {
            setDebouncedQuery(value)
            setIsOpen(true)
        }, 400)
    }

    const handleClear = () => {
        setQuery('')
        setDebouncedQuery('')
        setIsOpen(false)
    }

    return (
        <div ref={containerRef} className='relative w-full max-w-md'>
            <InputGroup className={'p-2 pr-1 h-10 bg-my-surface! '}>
                <InputGroupAddon align='start' >
                    <Search className='size-5 text-my-primary' />
                </InputGroupAddon>
                <InputGroupInput value={query} onChange={handleChange} className={'placeholder:text-text-secondary'} placeholder='Search...' />
                {query && (

                    <InputGroupAddon align='end' >
                        <Button variant='ghost' onClick={handleClear} className={'cursor-pointer'}>
                            <X className='size-5 text-my-primary' />
                        </Button>
                    </InputGroupAddon>
                )}
            </InputGroup>

            {isOpen && (
                <div className='absolute top-full mt-1 w-full z-50 rounded-md border bg-my-surface shadow-md overflow-hidden'>
                    {isLoading ? (
                        <div className='px-4 py-3 text-sm text-muted-foreground'>Searching...</div>
                    ) : !results?.length ? (
                        <div className='px-4 py-3 text-sm text-muted-foreground'>No results found</div>
                    ) : (
                        <ul className=' max-h-100 overflow-auto custom-scrollbar'>
                            <li className='p-4 pb-2
                              text-text-secondary uppercase'>
                                search results
                            </li>
                            {results.map((item) => (
                                <li key={item._id} className='hover:bg-my-primary/5 transition-colors'>
                                    <Link
                                        to={item.type === 'file' ? item.folder ? `/dashboard/folders/${item.folder._id}?fileId=${item._id}` : `/dashboard?fileId=${item._id}` : `/dashboard/folders/${item._id}`}
                                        className='flex items-center gap-3 px-4 py-2.5 text-sm  transition-colors'
                                        onClick={() => setIsOpen(false)}
                                    >
                                        {item.type === 'file' ? (
                                            <div className='p-2 bg-my-primary/30 rounded-sm'>

                                                <FileText className='shrink-0 size-6 text-my-primary' />
                                            </div>
                                        ) : (
                                            <div className='bg-my-primary/30 p-2 rounded-sm'>

                                                <Folder className='shrink-0 size-6 text-my-primary' />
                                            </div>
                                        )}
                                        <div className='flex-1 flex items-center justify-between  gap-2 group/search overflow-hidden'>
                                            <div className='flex-1 overflow-hidden'>
                                                <h5 className='truncate text-base'>{item.name}</h5>
                                                <span className='text-xs text-text-secondary'>
                                                    Folder - {item.type === 'folder' ? item?.parent?.name || 'root dir' : item?.folder?.name || 'root'} • {new Date(item.createdAt).toLocaleDateString()}
                                                </span>
                                            </div>
                                            <ChevronRight className='text-text-secondary group-hover/search:text-my-primary transition-transform group-hover/search:transform group-hover/search:translate-x-1 duration-200 ' />
                                        </div>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            )}
        </div>
    )
}

export default SearchInput