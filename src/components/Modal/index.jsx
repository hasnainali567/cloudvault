import { MODAL_CLASSES } from '@/lib/constant'
import React from 'react'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../ui/dialog'

const Modal = ({title, description, open, setOpen, children}) => {
    return (
        <Dialog open={open} onOpenChange={setOpen}>

            <DialogContent className={MODAL_CLASSES}>
                <DialogHeader className={'flex flex-col gap-0'}>
                    <DialogTitle className={'text-lg text-text-primary uppercase'}>
                        {title}
                    </DialogTitle>
                    <DialogDescription className={'text-xs text-text-secondary'}>
                        {description}
                    </DialogDescription>
                </DialogHeader>
                {children}
            </DialogContent>
        </Dialog>
    )
}

export default Modal