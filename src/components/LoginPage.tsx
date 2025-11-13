import { useState } from "react";
import { motion } from "motion/react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card } from "./ui/card";
import { Candy, Mail, Lock, User } from "lucide-react";
import { toast } from "sonner@2.0.3";

interface LoginPageProps {
  onLogin: (user: { email: string; name: string }) => void;
  onBackToShop: () => void;
}

export function LoginPage({ onLogin, onBackToShop }: LoginPageProps) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (isSignUp) {
      if (!formData.name || !formData.email || !formData.password) {
        toast.error("Please fill in all fields");
        return;
      }
      // Store user in localStorage
      const user = {
        name: formData.name,
        email: formData.email,
        stamps: 0,
        totalSpent: 0,
      };
      localStorage.setItem("sugarrush-user", JSON.stringify(user));
      toast.success(`Welcome to SugarRush, ${formData.name}! 🍭`);
      onLogin({ email: formData.email, name: formData.name });
    } else {
      if (!formData.email || !formData.password) {
        toast.error("Please enter email and password");
        return;
      }
      // Check if user exists
      const savedUser = localStorage.getItem("sugarrush-user");
      if (savedUser) {
        const user = JSON.parse(savedUser);
        if (user.email === formData.email) {
          toast.success(`Welcome back, ${user.name}! 🎉`);
          onLogin({ email: user.email, name: user.name });
        } else {
          toast.error("User not found. Please sign up!");
        }
      } else {
        toast.error("No account found. Please sign up!");
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-100 via-purple-100 to-yellow-100 dark:from-purple-950 dark:via-pink-950 dark:to-purple-900 p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
            className="inline-block mb-4"
          >
            <Candy className="w-16 h-16 text-primary" />
          </motion.div>
          <h1 className="font-chewy text-primary mb-2">SugarRush Sweets</h1>
          <p className="text-muted-foreground">
            {isSignUp ? "Create your sweet account" : "Welcome back!"}
          </p>
        </div>

        <Card className="p-8 shadow-2xl border-2">
          <form onSubmit={handleSubmit} className="space-y-6">
            {isSignUp && (
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    id="name"
                    type="text"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="pl-10"
                  />
                </div>
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="pl-10"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({ ...formData, password: e.target.value })
                  }
                  className="pl-10"
                />
              </div>
            </div>

            <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
              {isSignUp ? "Sign Up" : "Sign In"}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <button
              type="button"
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-primary hover:underline"
            >
              {isSignUp
                ? "Already have an account? Sign In"
                : "Don't have an account? Sign Up"}
            </button>
          </div>

          <div className="mt-4 text-center">
            <button
              type="button"
              onClick={onBackToShop}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              ← Back to Shop
            </button>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
