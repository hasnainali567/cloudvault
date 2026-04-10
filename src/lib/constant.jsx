import { LucideBadgeInfo } from "lucide-react";
import { BiSolidTrash, BiTrash } from "react-icons/bi";
import { FaClock, FaCloudBolt, FaFolderOpen, FaStar } from "react-icons/fa6";
import { MdDriveFileRenameOutline } from "react-icons/md";

export const FILE_MENU_ACTIONS = [
    {
        action: 'Info',
        icon: <LucideBadgeInfo />
    },
    {
        action: 'Rename',
        icon: <MdDriveFileRenameOutline />,
        // onSelect : (onSelect) => onSelect()
    },
    {
        action: 'Delete',
        icon: <BiTrash />
    },

]
export const FOLDER_MENU_ACTIONS = [
    {
        action: 'open',
        icon: <FaFolderOpen />,
        custumStyel: ''
    },
    {
        action: 'Info',
        icon: <LucideBadgeInfo />,
        cutomStyle: ''
    },
    {
        action: 'Rename',
        icon: <MdDriveFileRenameOutline />,
        cutomStyle: ''

    },
    {
        action: 'Trash',
        icon: <BiTrash />,
        cutomStyle: 'text-red! focus:text-red! hover:text-red! focus:bg-red/80'
    },

]

export const SKELETON_COUNT = 12;
export const OBSERVER_OPTIONS = {
    threshold: 0.1
};

export const MAIN_CONTAINER_CLASSES = 'w-full h-full px-2 md:px-6 flex flex-col overflow-hidden custom-scrollbar bg-[#0D0D1A]'
export const GRID_CLASSES = 'my-4 pb-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6 gap-4 max-h-full rounded-lg bg-[#0D0D1A] ';
export const DROPDOWN_CLASSES = 'bg-my-surface/70 backdrop-blur-2xl border-2 shadow-my-surface shadow'
export const DROPDOWN_ITEM_CLASSES = 'cursor-pointer text-text-secondary hover:bg-text-secondary/30!'

export const MODAL_CLASSES = 'bg-my-surface/60 backdrop-blur-2xl border-2 border-my-surface shadow-my-surface shadow'
export const SIDEBAR_ITEMS = [
    {
        name: 'Home',
        icon: <FaCloudBolt size={24} className='size-5' />,
        url: '/dashboard/'
    },
    {
        name: 'Recents',
        icon: <FaClock size={24} />,
        url: '/dashboard/recent'
    },
    {
        name: 'Starred',
        icon: <FaStar size={24} />,
        url: '/dashboard/starred'
    },
    {
        name: 'Trashed',
        icon: <BiSolidTrash size={24} />,
        url: '/dashboard/trashed'
    },
]