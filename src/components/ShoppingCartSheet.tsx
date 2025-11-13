import { ShoppingCart, X, Trash2, Plus, Minus } from "lucide-react";
import { Button } from "./ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "./ui/sheet";
import { Badge } from "./ui/badge";
import { ScrollArea } from "./ui/scroll-area";
import { Product } from "./ProductCard";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export interface CartItem extends Product {
  quantity: number;
}

interface ShoppingCartSheetProps {
  cart: CartItem[];
  onUpdateQuantity: (id: number, change: number) => void;
  onRemoveItem: (id: number) => void;
  onClearCart: () => void;
  onCheckout: () => void;
  isLoggedIn: boolean;
}

export function ShoppingCartSheet({
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onCheckout,
  isLoggedIn,
}: ShoppingCartSheetProps) {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <Sheet>
      <SheetTrigger className="relative inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2 transition-colors hover:bg-accent/90 text-accent-foreground">
        <ShoppingCart className="w-5 h-5" />
        Cart
        {itemCount > 0 && (
          <Badge className="absolute -top-2 -right-2 bg-destructive text-destructive-foreground px-2 py-0.5 min-w-6 h-6 flex items-center justify-center rounded-full">
            {itemCount}
          </Badge>
        )}
      </SheetTrigger>
      <SheetContent className="w-full sm:max-w-lg flex flex-col">
        <SheetHeader>
          <SheetTitle className="flex items-center justify-between">
            <span>Shopping Cart</span>
            {cart.length > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={onClearCart}
                className="text-destructive hover:text-destructive/90"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Clear All
              </Button>
            )}
          </SheetTitle>
        </SheetHeader>

        {cart.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
            <ShoppingCart className="w-24 h-24 text-muted-foreground/30 mb-4" />
            <h3 className="mb-2">Your cart is empty</h3>
            <p className="text-muted-foreground">Add some sweet treats to get started!</p>
          </div>
        ) : (
          <>
            <ScrollArea className="flex-1 -mx-6 px-6">
              <div className="space-y-4 py-4">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-4 bg-muted/50 p-3 rounded-lg border border-border"
                  >
                    <ImageWithFallback
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 object-cover rounded-lg"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="mb-1 truncate">{item.name}</h4>
                      <p className="text-primary mb-2">${item.price.toFixed(2)}</p>
                      <div className="flex items-center gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          className="h-7 w-7 p-0"
                        >
                          <Minus className="w-3 h-3" />
                        </Button>
                        <span className="w-8 text-center">{item.quantity}</span>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          className="h-7 w-7 p-0"
                        >
                          <Plus className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => onRemoveItem(item.id)}
                      className="text-destructive hover:text-destructive/90 h-8 w-8 p-0"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </ScrollArea>

            <div className="border-t border-border pt-4 space-y-4">
              <div className="flex items-center justify-between">
                <span>Subtotal ({itemCount} items)</span>
                <span className="text-primary">${total.toFixed(2)}</span>
              </div>
              <Button 
                className="w-full bg-primary hover:bg-primary/90" 
                size="lg"
                onClick={onCheckout}
                disabled={!isLoggedIn}
              >
                {isLoggedIn ? "Proceed to Checkout" : "Login to Checkout"}
              </Button>
              {!isLoggedIn && (
                <p className="text-center text-muted-foreground">
                  Please login to complete your purchase
                </p>
              )}
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
