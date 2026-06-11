import { Home, UtensilsCrossed, ShoppingCart, ClipboardList, User } from "lucide-react";
import { NavLink } from "react-router-dom";

const navItems = [
  {
    label: "Home",
    icon: Home,
    path: "/",
  },
  {
    label: "Menu",
    icon: UtensilsCrossed,
    path: "/menu",
  },
  {
    label: "Cart",
    icon: ShoppingCart,
    path: "/cart",
  },
  {
    label: "Orders",
    icon: ClipboardList,
    path: "/orders",
  },
  {
    label: "Profile",
    icon: User,
    path: "/profile",
  },
];

export default function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t">
      <div className="flex justify-around py-3">
        {navItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className="flex flex-col items-center text-xs"
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}