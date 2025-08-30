import { Link } from "react-router-dom";
import type { JSX } from "react";

export interface Item {
    label: string;
    icon: JSX.Element;
    active?: boolean;
    link: string;
}

const NavItem = ({ item }: { item: Item }) => {
    return (
        <li className={`flex p-2 justify-end items-center cursor-pointer ${item.active ? 'bg-primary text-white' : ''}`}>
            <Link to={item.link} className="flex items-center w-full">
                {item.icon}
                <h3 className="mr-2">{item.label}</h3>
            </Link>
        </li>
    );
}

export default NavItem;
