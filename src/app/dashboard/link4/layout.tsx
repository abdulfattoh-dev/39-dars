import Link4Tabs from '@/components/link4-tabs';
import React, { memo } from 'react';

const Layout = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className="flex ">
            <div className='flex-1'>
                <Link4Tabs />
                {children}
            </div>
        </div>
    );
};

export default memo(Layout);