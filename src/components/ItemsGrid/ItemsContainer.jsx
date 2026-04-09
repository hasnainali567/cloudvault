import { GRID_CLASSES } from '@/lib/constant';
import React from 'react'
import { Card } from '../ui/card';
import ImageItem from '../File/ImageItem';
import FolderItem from '../Folder/FolderItem';

const ItemsContainer = ({ items = [] }) => {
    console.log(items);

    return (
        items.map((item) => item.type === 'file' ? <ImageItem file={item} /> : <FolderItem folder={item} />)
    )
}

export default ItemsContainer