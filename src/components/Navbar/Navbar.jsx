import { Menu, X } from "lucide-react";
import Link from "./Link";
import { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const navLinks = [
    {
      id: 1,
      name: "Home",
      path: "/",
    },
    {
      id: 2,
      name: "Service",
      path: "/service",
    },
    {
      id: 3,
      name: "About",
      path: "/about",
    },
    {
      id: 4,
      name: "Contact",
      path: "/contact-us",
    },
  ];

  const links = navLinks?.map((route) => (
    <Link key={route?.id} route={route}></Link>
  ));

  return (
    <nav className="border-b-2 py-4 px-4">
      <div className="container mx-auto flex justify-between items-center">
        <span className="flex gap-6 items-center">
          <button className="md:hidden" onClick={() => setOpen(!open)}>
            {open ? <X size={25} /> : <Menu size={25} />}
          </button>
          <h2 className="text-3xl font-bold">
            Hello <span className="text-orange-500">Nav</span>
          </h2>
        </span>
        <ul
          className={`bg-amber-400 text-white p-6 rounded-2xl absolute duration-500 md:hidden ${
            open ? "top-18.5" : "-top-80 opacity-0"
          }`}
        >
          {links}
        </ul>
        <ul className="md:flex gap-2 lg:gap-8 hidden">{links}</ul>
        <button className="btn">Sign In</button>
      </div>
    </nav>
  );
};

export default Navbar;
