// import Link from "next/link";

// export default function Navbar() {
//   return (
//     <nav className="bg-black text-white p-4">
//       <div className="max-w-6xl mx-auto flex justify-between items-center">
//         {/* Logo */}
//         <h1 className="text-xl font-bold">TaskFlow</h1>

//         {/* Menu */}
//         <ul className="flex gap-6">
//           <li>
//             <Link href="/">Home</Link>
//           </li>
//           <li>
//             <Link href="/allProducts">All Products</Link>
//           </li>

//           <li>
//             <Link href="/about">About</Link>
//           </li>

//           <li>
//             <Link href="/contact">Contact</Link>
//           </li>
//         </ul>
//         <div>
//           <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
//             Login
//           </button>
//         </div>
//       </div>
//     </nav>
//   );
// }

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "All Products", path: "/allProducts" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="bg-black text-white p-4">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <h1 className="text-xl font-bold">TaskFlow</h1>

        {/* Menu */}
        <ul className="flex gap-6">
          {navLinks.map((link) => (
            <li key={link.path}>
              <Link
                href={link.path}
                className={`${
                  pathname === link.path
                    ? "text-blue-500 font-semibold"
                    : "text-white"
                } hover:text-blue-400 transition`}
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>

        {/* Button */}
        <div>
          <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
            Login
          </button>
        </div>
      </div>
    </nav>
  );
}
