import { ShoppingCart } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="bg-card rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all border-2 border-border h-full flex flex-col"
    >
      <div className="relative overflow-hidden h-56 bg-muted flex-shrink-0">
        <motion.div
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.4 }}
          className="w-full h-full"
        >
          <ImageWithFallback
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </motion.div>
        <Badge className="absolute top-3 right-3 bg-secondary text-secondary-foreground">
          {product.category}
        </Badge>
      </div>
      <div className="p-5 flex flex-col flex-1">
        <h3 className="mb-2 line-clamp-1">{product.name}</h3>
        <p className="text-muted-foreground mb-4 line-clamp-2 flex-1">{product.description}</p>
        <div className="flex items-center justify-between mt-auto">
          <span className="text-primary">${product.price.toFixed(2)}</span>
          <Button
            onClick={() => onAddToCart(product)}
            className="bg-primary hover:bg-primary/90 gap-2"
          >
            <ShoppingCart className="w-4 h-4" />
            Add to Cart
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
