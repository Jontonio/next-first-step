'use client'

import Link from 'next/link'
import miStyle from './ActiveLink.module.css';
import { usePathname } from 'next/navigation';

interface Props {
    path: string,
    label: string
}

export const ActiveLink = ({ label, path }:Props) => {

  const usePathName = usePathname();

  return (
    <Link className={`${miStyle.link} 
          ${usePathName==path?miStyle['active-link']:''}`} 
          href={path}>{label}
    </Link>
  )
}
