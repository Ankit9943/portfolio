import logo from "../assets/logo.png";
import { Link } from "react-router-dom";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "motion/react";
import { useState } from "react";

const Navbar = () => {
  const navItems = [
    {
      name: "Home",
      path: "/#home",
    },
    {
      name: "Projects",
      path: "/#projects",
    },
    {
      name: "About",
      path: "/#about",
    },
    // {
    //   name: "Blogs",
    //   path: "/blogs",
    // },
  ];

  const [hovered, setHovered] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > 10) {
      setScrolled(true);
    } else {
      setScrolled(false);
    }
  });

  const navWidth = useTransform(scrollY, [0, 100], ["97%", "92%"]);
  const navPadding = useTransform(scrollY, [0, 100], ["0.5rem", "0.75rem"]);
  const navBlur = useTransform(scrollY, [0, 100], ["blur(0px)", "blur(8px)"]);

  return (
    <motion.nav
      style={{
        width: navWidth,
        padding: navPadding,
        backdropFilter: navBlur,
        WebkitBackdropFilter: navBlur,
      }}
      animate={{
        boxShadow: scrolled
          ? "0 10px 40px rgba(0, 0, 0, 0.1), 0 2px 8px rgba(0, 0, 0, 0.06)"
          : "0 0 0 rgba(0, 0, 0, 0)",
        backgroundColor: scrolled
          ? "rgba(59, 130, 246, 0.95)"
          : "rgb(59, 130, 246)",
      }}
      transition={{
        boxShadow: { duration: 0.3, ease: "easeInOut" },
        backgroundColor: { duration: 0.3, ease: "easeInOut" },
      }}
      className="sticky top-5 z-50 mx-auto rounded-full"
    >
      <div className="flex items-center justify-between">
        <Link to="/">
          <motion.img
            src={logo}
            className="h-10 w-10 rounded-full md:h-12 md:w-12 lg:h-13 lg:w-13"
            alt="Logo"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center justify-center gap-1 md:flex lg:gap-2">
          {navItems.map((item, idx) => (
            <Link
              className="relative px-3 py-2 text-sm font-medium text-white/90 transition-colors hover:text-white lg:px-4 lg:text-base"
              key={idx}
              to={item.path}
              onMouseEnter={() => setHovered(idx)}
              onMouseLeave={() => setHovered(null)}
            >
              <AnimatePresence mode="wait">
                {hovered === idx && (
                  <motion.span
                    layoutId="hovered-span"
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.85 }}
                    transition={{
                      type: "spring",
                      stiffness: 400,
                      damping: 25,
                      mass: 0.5,
                    }}
                    className="absolute inset-0 h-full w-full rounded-full bg-white/25 shadow-lg backdrop-blur-sm"
                  />
                )}
              </AnimatePresence>
              <span className="relative z-10">{item.name}</span>
            </Link>
          ))}
        </div>

        {/* Mobile Navigation */}
        <div className="flex items-center gap-1 md:hidden">
          {navItems.map((item, idx) => (
            <Link
              className="relative px-2 py-1.5 text-xs font-medium text-white/90 transition-colors hover:text-white sm:px-2.5"
              key={idx}
              to={item.path}
              onMouseEnter={() => setHovered(idx)}
              onMouseLeave={() => setHovered(null)}
            >
              <AnimatePresence mode="wait">
                {hovered === idx && (
                  <motion.span
                    layoutId="hovered-span-mobile"
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.85 }}
                    transition={{
                      type: "spring",
                      stiffness: 400,
                      damping: 25,
                      mass: 0.5,
                    }}
                    className="absolute inset-0 h-full w-full rounded-full bg-white/25 backdrop-blur-sm"
                  />
                )}
              </AnimatePresence>
              <span className="relative z-10">{item.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
