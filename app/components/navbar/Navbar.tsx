import { HomeIcon } from "@primer/octicons-react";
import { ActiveLink } from "../active-link/ActiveLink";
import Link from "next/link";

const navItems = [
    { path: "/about", label: "about" },
    { path: "/contact", label: "contact" },
    { path: "/pricing", label: "pricing" },
];

export const Navbar = async () => {

    console.log("Navbar rendered");

    return (
        <nav className='flex bg-blue-800 bg-opacity-30 m-2 p-2 rounded'>

            <Link href={'/'} className="flex justify-center items-center">
                    <HomeIcon/>
                    <p className="m-1">Home</p>
            </Link>            

            <div className='flex flex-1'></div>
            { 
                navItems.map(item => (
                   <ActiveLink key={item.path} label={item.label} path={item.path}/> 
                ))
            }
        </nav>
    )
}
