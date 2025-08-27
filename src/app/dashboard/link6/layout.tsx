import Link6Tabs from '@/components/link6-tabs';
import React, { memo } from 'react';

const Layout = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className="flex ">
            <div className='flex-1'>
                <Link6Tabs />
                {children}
            </div>
        </div>
    );
};

export default memo(Layout);