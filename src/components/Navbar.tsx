import { Link, useLocation } from "react-router-dom";
import { ShoppingCart, Menu } from "lucide-react";
import { useCart } from "@/context/CartContext";
import logo from "@/assets/logo.png";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  const { totalItems } = useCart();
  const location = useLocation();

  const links = [
    { to: "/", label: "Home" },
    { to: "/shop", label: "Shop" },
    { to: "/about", label: "About" },
    { to: "/contact", label: "Contact" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-primary/95 backdrop-blur-md border-b border-secondary/20">
      <div className="container mx-auto px-4 flex items-center justify-between h-16 md:h-20">
        <Link to="/" className="flex items-center gap-2 md:gap-3 transition-transform hover:scale-105">
          <img src={logo} alt="Season King Enterprise" className="h-8 w-8 md:h-10 md:w-10 rounded-full object-cover" />
          <span className="font-serif text-base md:text-lg font-bold text-primary-foreground whitespace-nowrap">
            Season King
          </span>
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`text-sm font-medium transition-all hover:translate-y-[-2px] ${
                location.pathname === link.to
                  ? "text-secondary border-b-2 border-secondary"
                  : "text-primary-foreground/80 hover:text-secondary"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link to="/cart" className="relative text-primary-foreground/80 hover:text-secondary transition-all hover:scale-110">
            <ShoppingCart size={22} />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-secondary text-secondary-foreground text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>
        </div>

        {/* Mobile / Tablet */}
        <div className="md:hidden flex items-center gap-2">
          <Link to="/cart" className="relative text-primary-foreground/80 p-2">
            <ShoppingCart size={22} />
            {totalItems > 0 && (
              <span className="absolute top-1 right-1 bg-secondary text-secondary-foreground text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-primary-foreground">
                <Menu size={24} />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-primary text-primary-foreground border-secondary/20 w-[280px]">
              <SheetHeader className="mt-4">
                <SheetTitle className="text-left font-serif text-secondary text-2xl">Menu</SheetTitle>
              </SheetHeader>
              <div className="flex flex-col gap-6 mt-10">
                {links.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className={`text-lg font-medium transition-colors ${
                      location.pathname === link.to ? "text-secondary" : "text-primary-foreground/80 hover:text-secondary"
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
