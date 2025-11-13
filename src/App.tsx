import { useState, useEffect } from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { ProductsSection } from "./components/ProductsSection";
import { AboutSection } from "./components/AboutSection";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { LoadingScreen } from "./components/LoadingScreen";
import { LoginPage } from "./components/LoginPage";
import { CheckoutPage } from "./components/CheckoutPage";
import { Toaster } from "./components/ui/sonner";
import { CartItem } from "./components/ShoppingCartSheet";
import { Product } from "./components/ProductCard";
import { toast } from "sonner@2.0.3";
import { AnimatePresence } from "motion/react";

type Page = "shop" | "login" | "checkout";

interface UserData {
  email: string;
  name: string;
  stamps: number;
  totalSpent: number;
}

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [darkMode, setDarkMode] = useState(false);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState<Page>("shop");
  const [user, setUser] = useState<UserData | null>(null);

  // Load cart, user, and dark mode from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem("sugarrush-cart");
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (error) {
        console.error("Failed to parse cart from localStorage:", error);
      }
    }

    const savedUser = localStorage.getItem("sugarrush-user");
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (error) {
        console.error("Failed to parse user from localStorage:", error);
      }
    }

    const savedDarkMode = localStorage.getItem("sugarrush-darkmode");
    if (savedDarkMode === "true") {
      setDarkMode(true);
      document.documentElement.classList.add("dark");
    }

    // Simulate loading delay for loading animation
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("sugarrush-cart", JSON.stringify(cart));
  }, [cart]);

  const handleAddToCart = (product: Product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);

      if (existingItem) {
        toast.success(`Added another ${product.name} to cart! 🍬`);
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        toast.success(`${product.name} added to cart! 🎉`);
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
  };

  const handleUpdateQuantity = (id: number, change: number) => {
    setCart((prevCart) => {
      return prevCart
        .map((item) => {
          if (item.id === id) {
            const newQuantity = item.quantity + change;
            if (newQuantity <= 0) {
              toast.info(`${item.name} removed from cart`);
              return null;
            }
            return { ...item, quantity: newQuantity };
          }
          return item;
        })
        .filter((item): item is CartItem => item !== null);
    });
  };

  const handleRemoveItem = (id: number) => {
    const item = cart.find((item) => item.id === id);
    if (item) {
      toast.info(`${item.name} removed from cart`);
    }
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCart([]);
    toast.info("Cart cleared");
  };

  const handleToggleDarkMode = () => {
    setDarkMode((prev) => {
      const newMode = !prev;
      if (newMode) {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
      localStorage.setItem("sugarrush-darkmode", String(newMode));
      return newMode;
    });
  };

  const handleLogin = (userData: { email: string; name: string }) => {
    const savedUser = localStorage.getItem("sugarrush-user");
    if (savedUser) {
      const existingUser = JSON.parse(savedUser);
      setUser(existingUser);
    } else {
      const newUser = {
        email: userData.email,
        name: userData.name,
        stamps: 0,
        totalSpent: 0,
      };
      setUser(newUser);
      localStorage.setItem("sugarrush-user", JSON.stringify(newUser));
    }
    setCurrentPage("shop");
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("sugarrush-user");
    toast.info("Logged out successfully");
    setCurrentPage("shop");
  };

  const handleCheckout = () => {
    if (!user) {
      toast.error("Please login to checkout");
      setCurrentPage("login");
      return;
    }
    setCurrentPage("checkout");
  };

  const handleOrderComplete = (orderTotal: number) => {
    if (!user) return;

    // Calculate stamps earned (1 stamp per $10)
    const stampsEarned = Math.floor(orderTotal / 10);
    const newStamps = user.stamps + stampsEarned;
    const newTotalSpent = user.totalSpent + orderTotal;

    const updatedUser = {
      ...user,
      stamps: newStamps,
      totalSpent: newTotalSpent,
    };

    setUser(updatedUser);
    localStorage.setItem("sugarrush-user", JSON.stringify(updatedUser));
    
    // Clear cart
    setCart([]);
    
    // Go back to shop
    setTimeout(() => {
      setCurrentPage("shop");
      toast.success("Thank you for your order! Check your rewards card! 🎁");
    }, 1500);
  };

  return (
    <>
      <AnimatePresence>
        {loading && <LoadingScreen />}
      </AnimatePresence>

      {!loading && (
        <>
          {currentPage === "login" ? (
            <LoginPage
              onLogin={handleLogin}
              onBackToShop={() => setCurrentPage("shop")}
            />
          ) : currentPage === "checkout" ? (
            <CheckoutPage
              cart={cart}
              onBackToShop={() => setCurrentPage("shop")}
              onOrderComplete={handleOrderComplete}
              userName={user?.name || "Guest"}
              userStamps={user?.stamps || 0}
              userTotalSpent={user?.totalSpent || 0}
            />
          ) : (
            <div className="min-h-screen">
              <Header
                darkMode={darkMode}
                onToggleDarkMode={handleToggleDarkMode}
                cart={cart}
                onUpdateQuantity={handleUpdateQuantity}
                onRemoveItem={handleRemoveItem}
                onClearCart={handleClearCart}
                onCheckout={handleCheckout}
                isLoggedIn={!!user}
                userName={user?.name}
                onLoginClick={() => setCurrentPage("login")}
                onLogout={handleLogout}
              />
              <main>
                <Hero />
                <ProductsSection onAddToCart={handleAddToCart} />
                <AboutSection />
                <ContactSection />
              </main>
              <Footer />
            </div>
          )}
          <Toaster position="top-center" richColors />
        </>
      )}
    </>
  );
}
