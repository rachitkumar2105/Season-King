import { useState } from "react";
import { ShoppingCart, Plus, Minus } from "lucide-react";
import { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

const ProductCard = ({ product }: { product: Product }) => {
  const [quantity, setQuantity] = useState(product.minOrder);
  const { addToCart } = useCart();
  const { toast } = useToast();

  const handleAdd = () => {
    addToCart(product, quantity);
    toast({
      title: "Added to cart!",
      description: `${quantity} kg of ${product.name} added.`,
    });
  };

  return (
    <div className="bg-card rounded-lg overflow-hidden shadow-card hover:shadow-card-hover transition-shadow duration-300">
      <div className="aspect-square overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          width={400}
          height={400}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-5">
        <span className="text-xs font-medium text-secondary bg-secondary/10 px-2 py-1 rounded-full">
          {product.category}
        </span>
        <h3 className="font-serif text-lg font-bold mt-2 text-card-foreground">{product.name}</h3>
        <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{product.description}</p>
        <p className="text-xs text-muted-foreground mt-1">Origin: {product.origin}</p>

        <div className="mt-4 flex items-center justify-between">
          <span className="font-serif text-xl font-bold text-primary">
            ₹{product.pricePerKg.toLocaleString("en-IN")}
            <span className="text-xs font-sans text-muted-foreground">/kg</span>
          </span>
        </div>

        <div className="mt-3 flex items-center gap-2">
          <div className="flex items-center border border-border rounded-lg">
            <button
              onClick={() => setQuantity(Math.max(product.minOrder, quantity - (product.minOrder < 1 ? 0.5 : 1)))}
              className="p-2 hover:bg-muted transition-colors"
            >
              <Minus size={14} />
            </button>
            <span className="px-3 text-sm font-medium min-w-[3rem] text-center">{quantity} kg</span>
            <button
              onClick={() => setQuantity(quantity + (product.minOrder < 1 ? 0.5 : 1))}
              className="p-2 hover:bg-muted transition-colors"
            >
              <Plus size={14} />
            </button>
          </div>
          <Button onClick={handleAdd} className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90">
            <ShoppingCart size={16} className="mr-1" /> Add
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
