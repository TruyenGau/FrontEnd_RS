import { BiHomeAlt, BiInfoCircle, BiMenu, BiMoviePlay } from "react-icons/bi";
import NavItem from "./NavItem";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom"; // Import useLocation to get the current route

const defaultIconsize = '1.875rem';

// Items array without active property, as it's dynamically handled
const items = [
    { label: 'Home', icon: <BiHomeAlt size={defaultIconsize} />, link: '/' },
    { label: 'Recommend Movies', icon: <BiMoviePlay size={defaultIconsize} />, link: "/recommendation" },
    { label: 'About', icon: <BiInfoCircle size={defaultIconsize} />, link: "/about" },
];

const NavItemContainer = ({ currentPath }: { currentPath: string }) => (
    <>
        {items.map((item, index) => (
            <NavItem item={{ ...item, active: item.link === currentPath }} key={index} />
        ))}
    </>
);

const Index = () => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation(); // Get the current route location

    return (
        <nav className="col-span-1 bg-cyan-200">
            <div className="mx-4 flex justify-between items-center md:block">
                <h4 className="uppercase font-bold text-primary py-4 border-b text-right border-primary">Phimmoi.net</h4>
                <BiMenu
                    className="md:hidden cursor-pointer"
                    size={defaultIconsize}
                    onClick={() => { setIsOpen(!isOpen) }}
                />
            </div>
            <ul className={`mx-4 my-2 ${isOpen ? '' : 'hidden'} md:block`}>
                <NavItemContainer currentPath={location.pathname} />
            </ul>
        </nav>
    );
};

export default Index;
