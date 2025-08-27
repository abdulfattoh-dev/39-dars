import Link5Tabs from '@/components/link5-tabs';
import React, { memo } from 'react';

const Layout = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className="flex ">
            <div className='flex-1'>
                <Link5Tabs />
                {children}
            </div>
        </div>
    );
};

export default memo(Layout);