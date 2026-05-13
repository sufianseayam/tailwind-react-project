import Link from './Link';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

const navigationData = [
  {
    id: 1,
    name: "Home",
    path: "/"
  },
  {
    id: 2,
    name: "About",
    path: "/about"
  },
  {
    id: 3,
    name: "Services",
    path: "/services"
  },
  {
    id: 4,
    name: "Blog",
    path: "/blog"
  },
  {
    id: 5,
    name: "Contact",
    path: "/contact"
  }
];

const Navbar = () => {

    const [open, setOpen] = useState(false);

    const links = navigationData.map(route => (
        <Link
            key={route.id}
            route={route}
        />
    ));

    return (
        <nav className='flex justify-between items-center relative p-4'>

            <span
                className='flex items-center gap-2 cursor-pointer'
                onClick={() => setOpen(!open)}
            >

                {
                    open
                        ? <X className='md:hidden' />
                        : <Menu className='md:hidden' />
                }

                <h3>My Navbar</h3>

            </span>

            <ul
                className={`
                    md:flex gap-6 absolute md:static
                    bg-amber-300 md:bg-transparent
                    left-0 p-4 md:p-0 w-full md:w-auto
                    duration-1000 transition-all
                    ${open ? 'top-14' : '-top-60'}
                    md:top-0
                `}
            >
                {links}
            </ul>

            <button>Sign in</button>

        </nav>
    );
};

export default Navbar;