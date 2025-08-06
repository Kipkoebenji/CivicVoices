'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, User, Folder, Vote } from 'lucide-react';

const navItems = [
  { href: '/', label: 'Home', icon: <Home size={20} /> },
  { href: '/participate', label: 'Participate', icon: <Vote size={20} /> },
  { href: '/projects', label: 'Projects', icon: <Folder size={20} /> },
  { href: '/profile', label: 'Profile', icon: <User size={20} /> },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    
    <nav className="fixed bottom-0 md:top-0 md:bottom-auto left-0 right-0 bg-gray-200 border-t md:border-b md:border-t-0 shadow md:shadow-none z-50 ">
        
      <ul className="flex justify-around m-1 md:justify-center md:space-x-10 p-2">
        {navItems.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className={`flex flex-col items-center text-sm ${
                pathname === item.href ? 'text-blue-600' : 'text-gray-500'
              } hover:text-blue-600 transition`}
            >
              {item.icon}
              <span className="text-xs md:hidden">{item.label}</span>
              <span className="hidden md:inline">{item.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
