import OrderTabs from '@/components/order-tabs';
import React, { memo } from 'react';

const Layout = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className="flex ">
            <div className='flex-1'>
                <OrderTabs />
                {children}
            </div>
        </div>
    );
};

export default memo(Layout);