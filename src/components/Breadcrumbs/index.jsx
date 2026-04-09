import React from 'react'
import {
    BreadcrumbItem,
    BreadcrumbList,
    BreadcrumbSeparator,
    BreadcrumbLink,
    BreadcrumbPage,
    Breadcrumb as ShadcnBreadcrumb
} from '../ui/breadcrumb'
import { Link } from 'react-router-dom'

const Breadcrumb = ({ items = [], children }) => {
    return (
        <ShadcnBreadcrumb>
            <BreadcrumbList>
                {items.map((item, index) => {
                    const isLast = index === items.length - 1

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
                {
                    children &&
                    (<>
                        <BreadcrumbSeparator />
                        <BreadcrumbItem >
                            <BreadcrumbPage asChild>
                                {children}
                            </BreadcrumbPage>
                        </BreadcrumbItem>
                    </>
                    )
                }

            </BreadcrumbList>
        </ShadcnBreadcrumb>
    )
}

export default Breadcrumb