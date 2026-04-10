import React from 'react'
import {
    BreadcrumbItem,
    BreadcrumbList,
    BreadcrumbSeparator,
    BreadcrumbLink,
    BreadcrumbPage,
    BreadcrumbEllipsis,
    Breadcrumb as ShadcnBreadcrumb
} from '../ui/breadcrumb'
import { Link } from 'react-router-dom'
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuTrigger } from '../ui/dropdown-menu'
import { Button } from '../ui/button'
import { DROPDOWN_CLASSES, DROPDOWN_ITEM_CLASSES } from '@/lib/constant'

const MAX_VISIBLE = 3 // first + ellipsis + last

const Breadcrumb = ({ items = [], extra = null }) => {
    const shouldCollapse = items.length > MAX_VISIBLE

    const visibleItems = shouldCollapse
        ? [items[0], null, items[items.length - 1]] // null = ellipsis slot
        : items

    const hasExtra = extra !== null && extra !== undefined
    const totalItems = visibleItems.length
    const dropdownItems = shouldCollapse ? items.slice(1, -1) : [] // items to show in dropdown when collapsed

    return (
        <ShadcnBreadcrumb>
            <BreadcrumbList>
                {visibleItems.map((item, index) => {
                    const isLast = index === totalItems - 1 && !hasExtra

                    // Ellipsis slot
                    if (item === null) {
                        return (
                            <React.Fragment key="ellipsis">
                                <BreadcrumbItem>
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant='ghost'>
                                                <BreadcrumbEllipsis />
                                                <span className='sr-only'>More</span>
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent className={DROPDOWN_CLASSES}>
                                            <DropdownMenuGroup>
                                                {dropdownItems.map((dropdownItem) => (
                                                    <DropdownMenuItem key={dropdownItem.key ?? dropdownItem.label} className={DROPDOWN_ITEM_CLASSES}>
                                                        <Link to={dropdownItem.href}>{dropdownItem.label}</Link>
                                                    </DropdownMenuItem>
                                                ))}
                                            </DropdownMenuGroup>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </BreadcrumbItem>
                                <BreadcrumbSeparator />
                            </React.Fragment>
                        )
                    }

                    return (
                        <React.Fragment key={item.key ?? item.label}>
                            <BreadcrumbItem>
                                {isLast ? (
                                    <BreadcrumbPage>{item.label}</BreadcrumbPage>
                                ) : (
                                    <BreadcrumbLink asChild>
                                        <Link to={item.href}>{item.label}</Link>
                                    </BreadcrumbLink>
                                )}
                            </BreadcrumbItem>
                            {!isLast && <BreadcrumbSeparator />}
                        </React.Fragment>
                    )
                })}

                {hasExtra && (
                    <>
                        {/* Only show separator if there were items before */}
                        {items.length > 0 && <BreadcrumbSeparator />}
                        <BreadcrumbItem>
                            <BreadcrumbPage asChild>
                                {extra}
                            </BreadcrumbPage>
                        </BreadcrumbItem>
                    </>
                )}
            </BreadcrumbList>
        </ShadcnBreadcrumb>
    )
}

export default Breadcrumb