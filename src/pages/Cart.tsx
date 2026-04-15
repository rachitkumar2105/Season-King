import { Link } from "react-router-dom";
import { Trash2, ShoppingCart, ArrowRight } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";

const Cart = () => {
  const { items, removeFromCart, updateQuantity, totalAmount } = useCart();

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center bg-background">
        <ShoppingCart size={64} className="text-muted-foreground/30" />
        <h2 className="font-serif text-2xl font-bold mt-4 text-foreground">Your Cart is Empty</h2>
        <p className="text-muted-foreground mt-2">Browse our collection and add some premium teas!</p>
        <Button asChild className="mt-6 bg-primary text-primary-foreground hover:bg-primary/90">
          <Link to="/shop">Browse Teas</Link>
        </Button>
      </div>
    );
  }

  const gst = totalAmount * 0.18;
  const grandTotal = totalAmount + gst;

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="font-serif text-4xl font-bold text-foreground mb-8">Your Cart</h1>

        <div className="space-y-4">
          {items.map((item) => (
            <div key={item.product.id} className="bg-card rounded-lg p-4 shadow-card flex flex-col sm:flex-row items-center gap-4">
              <div className="flex items-center w-full sm:w-auto gap-4">
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg object-cover"
                  loading="lazy"
                  width={80}
                  height={80}
                />
                <div className="flex-1">
                  <h3 className="font-serif font-bold text-card-foreground text-sm sm:text-base">{item.product.name}</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground">{item.product.category} · ₹{item.product.pricePerKg}/kg</p>
                </div>
              </div>
              
              <div className="flex items-center justify-between w-full sm:w-auto gap-4 mt-2 sm:mt-0">
                <div className="flex items-center border border-border rounded-lg">
                  <button
                    onClick={() => updateQuantity(item.product.id, item.quantity - (item.product.minOrder < 1 ? 0.5 : 1))}
                    className="px-3 py-2 hover:bg-muted text-lg font-bold"
                  >
                    −
                  </button>
                  <span className="px-3 text-sm font-medium min-w-[3rem] text-center">{item.quantity} kg</span>
                  <button
                    onClick={() => updateQuantity(item.product.id, item.quantity + (item.product.minOrder < 1 ? 0.5 : 1))}
                    className="px-3 py-2 hover:bg-muted text-lg font-bold"
                  >
                    +
                  </button>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-serif font-bold text-foreground sm:min-w-[5rem] text-right">
                    ₹{(item.product.pricePerKg * item.quantity).toLocaleString("en-IN")}
                  </span>
                  <button onClick={() => removeFromCart(item.product.id)} className="p-2 text-destructive hover:bg-destructive/10 rounded-full transition-colors">
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="mt-8 bg-card rounded-lg p-6 shadow-card">
          <h3 className="font-serif text-xl font-bold text-card-foreground mb-4">Order Summary</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-muted-foreground">
              <span>Subtotal</span>
              <span>₹{totalAmount.toLocaleString("en-IN")}</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>GST (18%)</span>
              <span>₹{gst.toLocaleString("en-IN")}</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Shipping</span>
              <span>Calculated at checkout</span>
            </div>
            <hr className="my-3 border-border" />
            <div className="flex justify-between font-serif text-xl font-bold text-card-foreground">
              <span>Total</span>
              <span>₹{grandTotal.toLocaleString("en-IN")}</span>
            </div>
          </div>
          <Button asChild className="w-full mt-6 bg-secondary text-secondary-foreground hover:bg-secondary/90 font-semibold" size="lg">
            <Link to="/checkout">
              Proceed to Checkout <ArrowRight size={18} className="ml-2" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
