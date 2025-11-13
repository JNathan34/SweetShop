import { Candy, Moon, Sun, LogIn, LogOut, User } from "lucide-react";
import { Button } from "./ui/button";
import { motion } from "motion/react";
import { ShoppingCartSheet, CartItem } from "./ShoppingCartSheet";
import { Badge } from "./ui/badge";

interface HeaderProps {
  darkMode: boolean;
  onToggleDarkMode: () => void;
  cart: CartItem[];
  onUpdateQuantity: (id: number, change: number) => void;
  onRemoveItem: (id: number) => void;
  onClearCart: () => void;
  onCheckout: () => void;
  isLoggedIn: boolean;
  userName?: string;
  onLoginClick: () => void;
  onLogout: () => void;
}

export function Header({
  darkMode,
  onToggleDarkMode,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onCheckout,
  isLoggedIn,
  userName,
  onLoginClick,
  onLogout,
}: HeaderProps) {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-sm border-b-2 border-border shadow-md">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => scrollToSection("hero")}
          >
            <Candy className="w-8 h-8 text-primary" />
            <span className="font-chewy text-primary">SugarRush Sweets</span>
          </motion.div>

          <div className="hidden md:flex items-center gap-6">
            <button
              onClick={() => scrollToSection("products")}
              className="hover:text-primary transition-colors"
            >
              Shop
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="hover:text-primary transition-colors"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="hover:text-primary transition-colors"
            >
              Contact
            </button>
          </div>

          <div className="flex items-center gap-3">
            {isLoggedIn && userName && (
              <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-primary/10 rounded-full">
                <User className="w-4 h-4 text-primary" />
                <span className="text-primary">{userName}</span>
              </div>
            )}
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggleDarkMode}
              className="hover:bg-muted"
            >
              {darkMode ? (
                <Sun className="w-5 h-5" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </Button>
            {isLoggedIn ? (
              <Button
                variant="ghost"
                size="icon"
                onClick={onLogout}
                className="hover:bg-muted"
                title="Logout"
              >
                <LogOut className="w-5 h-5" />
              </Button>
            ) : (
              <Button
                variant="ghost"
                onClick={onLoginClick}
                className="gap-2"
              >
                <LogIn className="w-5 h-5" />
                <span className="hidden md:inline">Login</span>
              </Button>
            )}
            <ShoppingCartSheet
              cart={cart}
              onUpdateQuantity={onUpdateQuantity}
              onRemoveItem={onRemoveItem}
              onClearCart={onClearCart}
              onCheckout={onCheckout}
              isLoggedIn={isLoggedIn}
            />
          </div>
        </div>
      </nav>
    </header>
  );
}
