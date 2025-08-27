'use client'
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { memo } from 'react';

const PaymentTabs = () => {
    const path = usePathname()

    const activeClassName = (pathname: string) => {
        return path === pathname ? "underline text-blue-500" : ""
    }

    return (
        <div>
            <ul className='flex gap-10'>
                <li>
                    <Link className={`${activeClassName('/dashboard/payment')}`} href={'/dashboard/payment'}>Tab1</Link>
                </li>
                <li>
                    <Link className={`${activeClassName('/dashboard/payment/tab2')}`} href={'/dashboard/payment/tab2'}>Tab2</Link>
                </li>
                <li>
                    <Link className={`${activeClassName('/dashboard/payment/tab3')}`} href={'/dashboard/payment/tab3'}>Tab3</Link>
                </li>
            </ul>
        </div>
    );
};

export default memo(PaymentTabs);