import { ArrowUp, Candy } from "lucide-react";
import { Button } from "./ui/button";
import { motion } from "motion/react";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-card border-t-2 border-border py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center text-center space-y-6">
          <motion.div
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2"
          >
            <Candy className="w-8 h-8 text-primary" />
            <span className="font-chewy text-primary">SugarRush Sweets</span>
          </motion.div>

          <p className="text-muted-foreground max-w-md">
            Bringing sweetness to your life, one treat at a time. Thank you for
            choosing SugarRush Sweets!
          </p>

          <div className="flex gap-4">
            <Button
              onClick={scrollToTop}
              variant="outline"
              className="gap-2 hover:bg-primary hover:text-primary-foreground hover:border-primary"
            >
              <ArrowUp className="w-4 h-4" />
              Back to Top
            </Button>
          </div>

          <div className="pt-6 border-t border-border w-full">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} SugarRush Sweets. All rights reserved.
              Made with 💖 and lots of sugar!
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
