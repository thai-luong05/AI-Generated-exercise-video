import { createTheme, Dropdown, DropdownItem, Navbar, NavbarBrand, NavbarCollapse, NavbarLink, NavbarToggle } from "flowbite-react";
import { LogOut, Settings, User } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

const navbarTheme = createTheme({
  navbar: {
    root: {
      base: "py-4 border border-gray-400 z-50",
    },
    brand: {
      base: "text-lg font-semibold hover:text-primary-600 cursor-pointer"
    },
    link: {
      base: "text-lg font-semibold hover:text-primary-600 cursor-pointer",
      active: {
        on: "",
        off: "text-black"
      }
    },
    toggle: {
      base: "text-black hover:text-primary-600 focus:ring-transparent"
    }
  },
  dropdown: {
    floating: {
      item: {
        base: "text-black hover:text-white hover:!bg-primary-600"
      }
    }
  }
});

export function AppNavbar() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  
  const links = [
    { to: "/user/workouts", label: "My Workouts" },
    { to: "/user/schedule", label: "Schedule" },
    { to: "/user/analytics", label: "Analytics" },
    { to: "/user/library", label: "Library" }
  ];

  return (
    <Navbar theme={navbarTheme.navbar} className="w-full fixed top-0 left-0">
      {/* Home */}
      <NavbarBrand 
        as={"a"}
        onClick={() => navigate("/")}
      >
        Home
      </NavbarBrand>

      <div className="flex items-center order-1 md:order-2">
        <NavbarToggle className="ml-auto" />

        {/* User dropdown */}
        <Dropdown
          theme={navbarTheme.dropdown}
          dismissOnClick={true}
          renderTrigger={() => <User className="ml-6 cursor-pointer hover:text-blue-600" />}
        >
          <DropdownItem
            icon={Settings}
          >
            Settings
          </DropdownItem>
          <DropdownItem
            icon={LogOut}
          >
            Logout
          </DropdownItem>
        </Dropdown>
      </div>

      {/* Links */}
      <NavbarCollapse className="md:ml-auto order-2 md:order-1">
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
