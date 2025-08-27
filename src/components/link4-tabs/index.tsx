'use client'
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { memo } from 'react';

const Link4Tabs = () => {
    const path = usePathname()

    const activeClassName = (pathname: string) => {
        return path === pathname ? "underline text-blue-500" : ""
    }

    return (
        <div>
            <ul className='flex gap-10'>
                <li>
                    <Link className={`${activeClassName('/dashboard/link4')}`} href={'/dashboard/link4'}>Tab1</Link>
                </li>
                <li>
                    <Link className={`${activeClassName('/dashboard/link4/tab2')}`} href={'/dashboard/link4/tab2'}>Tab2</Link>
                </li>
                <li>
                    <Link className={`${activeClassName('/dashboard/link4/tab3')}`} href={'/dashboard/link4/tab3'}>Tab3</Link>
                </li>
            </ul>
        </div>
    );
};

export default memo(Link4Tabs);