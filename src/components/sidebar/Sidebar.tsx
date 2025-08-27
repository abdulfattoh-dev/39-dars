'use client'
import { SIDEBAR } from '@/static';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { memo } from 'react';

const Sidebar = () => {
  const path = usePathname()

  const activeClassName = (pathname: string) => {
    return path === pathname ? "underline text-blue-500" : ""
  }

  return (
    <div className="w-[250px] h-screen overflow-auto bg-slate-900 p-4 text-white">
      <h2>Dashboard</h2>
      <ul className='my-10'>
        {
          SIDEBAR?.map((item: any) => (
            <li key={item.id}>
              <Link className={`${activeClassName(item.path)}`} href={`${item.path}`}>{item.title}</Link>
            </li>
          ))
        }
      </ul>
    </div>
  );
};

export default memo(Sidebar);