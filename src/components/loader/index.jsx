import { Loader2 } from 'lucide-react'
import React from 'react'
import ProgressBar from './ProgressBar'

const Loader = () => {
  return (
    <div className='fixed top-0 left-0 right-0 bottom-0 flex items-center justify-center'>
        <Loader2 className='animate-spin size-20' size={56}  />
    </div>
  )
}

export default Loader
export { ProgressBar }