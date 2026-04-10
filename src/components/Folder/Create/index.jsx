import { Button } from '@/components/ui/button';
import { DialogClose, DialogFooter } from '@/components/ui/dialog';
import { Field, FieldDescription, FieldLabel } from '@/components/ui/field';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group';
import React from 'react'
import { useForm } from 'react-hook-form'
import { FaFolder, FaFolderPlus } from 'react-icons/fa6';

const Create = ({ onSubmit }) => {
    const { register, handleSubmit, formState } = useForm();
    const { errors, } = formState

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <Field>
                <FieldLabel className='text-sm'>Folder Name</FieldLabel>
                <InputGroup className={'h-fit bg-my-surface! p-2 py-1 flex items-center gap-2 text-text-primary hover:bg-my-surface!'}>
                    <InputGroupAddon className={''}>
                        <FaFolder className='size-6 text-my-primary' />
                    </InputGroupAddon>
                    <InputGroupInput {...register('name', {
                        required: 'Folder name is required!',
                        minLength: { value: 5, message: 'Folder name must be 5 characters' },
                        maxLength: { value: 20, message: "Folder name can't be more than 20" }
                    })} className={'text-base! text-text-primary p-0 placeholder:text-text-secondary/70'} placeholder='Enter Folder Name' />
                </InputGroup>
                <FieldDescription className={'text-text-secondary'}>
                    {errors && errors.name?.message || null}
                </FieldDescription>
            </Field>
            <DialogFooter className='flex justify-end gap-2 pt-8'>
                <DialogClose className={'w-full'}>
                    <Button type='button' variant='ghost' className={' hover:bg-my-primary/5 cursor-pointer h-full w-full text-base text-text-primary'} >Cancel</Button>
                </DialogClose>
                <Button type='submit' className={'bg-my-primary hover:bg-my-primary/60 cursor-pointer h-fit p-2 px-4 flex items-center gap-2 '}>
                    <FaFolderPlus className='size-6 text-text-primary' />
                    <span className='text-base text-text-primary'>
                        Create Folder
                    </span>
                </Button>
            </DialogFooter>
        </form>
    )
}

export default Create