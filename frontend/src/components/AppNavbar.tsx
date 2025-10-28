import { createTheme, Navbar, NavbarBrand, NavbarCollapse, NavbarLink, NavbarToggle } from "flowbite-react";
import { User } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

export const navbarTheme = createTheme({
  navbar: {
    root: {
      base: " w-full fixed top-0 left-0 !bg-white shadow-md list-none",
    },
    brand: {
      base: "text-xl font-semibold hover:!text-blue-600 cursor-pointer"
    },
    link: {
      base: "!bg-white text-xl !text-black font-semibold hover:!text-blue-600 cursor-pointer",
      active: { 
        on: "font-bold underline decoration-2 underline-offset-6", 
        off: "!text-black hover:!text-blue-600" 
      },
    },
    toggle: {
      base: "!text-black hover:!bg-black hover:!text-blue-600 focus:!ring-black",
    }
  }
});

export function AppNavbar() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  
  const links = [
    { to: "/user/my-workouts", label: "My Workouts" },
    { to: "/user/schedule", label: "Schedule" },
    { to: "/user/analytics", label: "Analytics" },
    { to: "/user/library", label: "Library" },
    { to: "/user/account", label: (
      <>
        <User className="hidden md:inline"/>
        <span className="md:hidden">Account</span>
      </>
    )}
  ];

  return (
    <Navbar theme={navbarTheme.navbar}>
      {/* Home */}
      <NavbarBrand 
        as={"div"}
        onClick={() => navigate("/")}
      >
        Home
      </NavbarBrand>

      <NavbarToggle/>

      <NavbarCollapse>
        {/* Links */}
        {links.map((link) => (
          <NavbarLink 
              key={link.to}
              active={pathname === link.to}
              onClick={() => navigate(link.to)}
            >
              {link.label}
            </NavbarLink>
        ))}
      </NavbarCollapse>
    </Navbar>
  );
}

export default AppNavbar;
