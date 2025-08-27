import PaymentTabs from '@/components/payment-tabs';
import Sidebar from '@/components/sidebar/Sidebar';
import React, { memo } from 'react';

const Layout = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className="flex ">
            <div className='flex-1'>
                <PaymentTabs />
                {children}
            </div>
        </div>
    );
};

export default memo(Layout);