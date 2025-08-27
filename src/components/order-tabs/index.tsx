'use client'
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { memo } from 'react';

const OrderTabs = () => {
    const path = usePathname()

    const activeClassName = (pathname: string) => {
        return path === pathname ? "underline text-blue-500" : ""
    }

    return (
        <div>
            <ul className='flex gap-10'>
                <li>
                    <Link className={`${activeClassName('/dashboard/order')}`} href={'/dashboard/order'}>Tab1</Link>
                </li>
                <li>
                    <Link className={`${activeClassName('/dashboard/order/tab2')}`} href={'/dashboard/order/tab2'}>Tab2</Link>
                </li>
                <li>
                    <Link className={`${activeClassName('/dashboard/order/tab3')}`} href={'/dashboard/order/tab3'}>Tab3</Link>
                </li>
            </ul>
        </div>
    );
};

export default memo(OrderTabs);