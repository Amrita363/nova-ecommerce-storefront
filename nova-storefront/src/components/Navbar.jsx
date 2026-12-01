
// import { Link, NavLink } from "react-router-dom";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   ShoppingBag,
//   Menu,
//   X,
//   ArrowUpRight,
//   House,
//   Store,
//   ClipboardList
// } from "lucide-react";
// import { useState } from "react";
// import { useCart } from "../context/CartContext";

// export default function Navbar() {
//   const { count } = useCart();
//   const [open, setOpen] = useState(false);

//   const navItems = [
//     { name: "Home", path: "/", icon: House },
//     { name: "Shop", path: "/shop", icon: Store },
//     { name: "Orders", path: "/orders", icon: ClipboardList }
//   ];

//   const navClass = ({ isActive }) =>
//     `relative transition-colors duration-200 ${
//       isActive
//         ? "text-black"
//         : "text-black/45 hover:text-black"
//     }`;

//   return (
//     <header className="sticky top-0 z-50 border-b border-black/[.06] bg-[#f5f4f0]/90 backdrop-blur-2xl">

//       <div className="container-wide flex h-[76px] items-center justify-between">

//         {/* Logo */}
//         <Link
//           to="/"
//           onClick={() => setOpen(false)}
//           className="font-display text-[27px] font-black tracking-[-2px] text-[#111114]"
//         >
//           NOVA<span className="text-[#a4cf42]">.</span>
//         </Link>

//         {/* Desktop Navigation */}
//         <nav className="hidden items-center gap-9 text-[12px] font-bold md:flex">

//           {navItems.map((item) => (
//             <NavLink
//               key={item.path}
//               to={item.path}
//               end={item.path === "/"}
//               className={navClass}
//             >
//               {({ isActive }) => (
//                 <>
//                   {item.name}

//                   {isActive && (
//                     <motion.span
//                       layoutId="activeNav"
//                       className="absolute -bottom-2 left-0 h-[2px] w-full rounded-full bg-[#a4cf42]"
//                     />
//                   )}
//                 </>
//               )}
//             </NavLink>
//           ))}

//         </nav>

//         {/* Right Actions */}
//         <div className="flex items-center gap-3">

//           {/* Shopping Bag */}
//           <Link
//             to="/cart"
//             className="group flex items-center gap-2 rounded-full bg-[#111114] px-4 py-3 text-xs font-bold text-white transition hover:bg-[#303038]"
//           >
//             <ShoppingBag size={15} />

//             <span>Bag</span>

//             <motion.span
//               key={count}
//               initial={{ scale: 0.4, rotate: -15 }}
//               animate={{ scale: 1, rotate: 0 }}
//               className="grid h-5 min-w-5 place-items-center rounded-full bg-[#c8f169] px-1 text-[10px] font-black text-black"
//             >
//               {count}
//             </motion.span>
//           </Link>

//           {/* Mobile Menu Button */}
//           <button
//             aria-label={open ? "Close menu" : "Open menu"}
//             aria-expanded={open}
//             onClick={() => setOpen(!open)}
//             className="grid h-10 w-10 place-items-center rounded-full border border-black/10 transition hover:bg-black/5 md:hidden"
//           >
//             {open ? <X size={19} /> : <Menu size={19} />}
//           </button>

//         </div>
//       </div>

//       {/* Mobile Navigation */}
//       <AnimatePresence>
//         {open && (
//           <motion.nav
//             initial={{ height: 0, opacity: 0 }}
//             animate={{ height: "auto", opacity: 1 }}
//             exit={{ height: 0, opacity: 0 }}
//             transition={{ duration: 0.25 }}
//             className="overflow-hidden border-t border-black/5 bg-[#f5f4f0] md:hidden"
//           >
//             <div className="container-wide flex flex-col gap-1 py-4">

//               {navItems.map((item) => {
//                 const Icon = item.icon;

//                 return (
//                   <NavLink
//                     key={item.path}
//                     to={item.path}
//                     end={item.path === "/"}
//                     onClick={() => setOpen(false)}
//                     className={({ isActive }) =>
//                       `flex items-center justify-between rounded-xl px-4 py-4 text-sm font-semibold transition ${
//                         isActive
//                           ? "bg-[#c8f169] text-black"
//                           : "text-black/60 hover:bg-black/5 hover:text-black"
//                       }`
//                     }
//                   >
//                     <span className="flex items-center gap-3">
//                       <Icon size={18} />
//                       {item.name}
//                     </span>

//                     <ArrowUpRight size={16} />
//                   </NavLink>
//                 );
//               })}

//             </div>
//           </motion.nav>
//         )}
//       </AnimatePresence>

//     </header>
//   );
// }


import { Link, NavLink, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingBag,
  Menu,
  X,
  ArrowUpRight,
  House,
  Store,
  ClipboardList
} from "lucide-react";
import { useState } from "react";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { count } = useCart();
  const location = useLocation();
  const [open, setOpen] = useState(false);

  // Detect whether the current page is the Landing page
  const isLandingPage = location.pathname === "/";

  const navItems = [
    { name: "Home", path: "/", icon: House },
    { name: "Shop", path: "/shop", icon: Store },
    { name: "Orders", path: "/orders", icon: ClipboardList }
  ];

  const navClass = ({ isActive }) =>
    `relative transition-colors duration-200 ${
      isActive
        ? "text-black"
        : "text-black/45 hover:text-black"
    }`;

  return (
    <header
      className={`sticky top-0 z-50 border-b backdrop-blur-2xl transition-colors duration-300 ${
        isLandingPage
          ? "border-white/10 bg-[#070817]"
          : "border-black/[.06] bg-[#f5f4f0]/90"
      }`}
    >

      <div className="container-wide flex h-[76px] items-center justify-between">

        {/* Logo */}
        <Link
          to="/"
          onClick={() => setOpen(false)}
          className={`font-display text-[27px] font-black tracking-[-2px] ${
            isLandingPage ? "text-white" : "text-[#111114]"
          }`}
        >
          NOVA<span className="text-[#a4cf42]">.</span>
        </Link>

        {/* Desktop Navigation - Hidden on Landing */}
        {!isLandingPage && (
          <nav className="hidden items-center gap-9 text-[12px] font-bold md:flex">

            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                className={navClass}
              >
                {({ isActive }) => (
                  <>
                    {item.name}

                    {isActive && (
                      <motion.span
                        layoutId="activeNav"
                        className="absolute -bottom-2 left-0 h-[2px] w-full rounded-full bg-[#a4cf42]"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}

          </nav>
        )}

        {/* Right Actions */}
        <div className="flex items-center gap-3">

          {/* Shopping Bag - Visible on All Pages */}
          <Link
            to="/cart"
            onClick={() => setOpen(false)}
            className="group flex items-center gap-2 rounded-full bg-[#111114] px-4 py-3 text-xs font-bold text-white transition hover:bg-[#303038]"
          >
            <ShoppingBag size={15} />

            <span>Bag</span>

            <motion.span
              key={count}
              initial={{ scale: 0.4, rotate: -15 }}
              animate={{ scale: 1, rotate: 0 }}
              className="grid h-5 min-w-5 place-items-center rounded-full bg-[#c8f169] px-1 text-[10px] font-black text-black"
            >
              {count}
            </motion.span>
          </Link>

          {/* Mobile Menu - Hidden on Landing */}
          {!isLandingPage && (
            <button
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen(!open)}
              className="grid h-10 w-10 place-items-center rounded-full border border-black/10 transition hover:bg-black/5 md:hidden"
            >
              {open ? <X size={19} /> : <Menu size={19} />}
            </button>
          )}

        </div>
      </div>

      {/* Mobile Navigation - Hidden on Landing */}
      <AnimatePresence>
        {!isLandingPage && open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-black/5 bg-[#f5f4f0] md:hidden"
          >
            <div className="container-wide flex flex-col gap-1 py-4">

              {navItems.map((item) => {
                const Icon = item.icon;

                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === "/"}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center justify-between rounded-xl px-4 py-4 text-sm font-semibold transition ${
                        isActive
                          ? "bg-[#c8f169] text-black"
                          : "text-black/60 hover:bg-black/5 hover:text-black"
                      }`
                    }
                  >
                    <span className="flex items-center gap-3">
                      <Icon size={18} />
                      {item.name}
                    </span>

                    <ArrowUpRight size={16} />
                  </NavLink>
                );
              })}

            </div>
          </motion.nav>
        )}
      </AnimatePresence>

    </header>
  );
}
