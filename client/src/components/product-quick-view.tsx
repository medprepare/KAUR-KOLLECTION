import { useState, useEffect } from "react";
import { Product } from "@/lib/data";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ShoppingBag, Plus, Minus, Eye } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { Link } from "wouter";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";

interface ProductQuickViewProps {
  product: Product;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ProductQuickView({ product, open, onOpenChange }: ProductQuickViewProps) {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState<string | null>(product.sizes?.[0] || null);
  const [selectedColor, setSelectedColor] = useState<string | null>(product.colors?.[0] || null);
  
  const isSoldOut = (product.stock ?? 1) === 0;
  const maxStock = product.stock ?? 999;

  useEffect(() => {
    if (open) {
      setQuantity(1);
      setSelectedSize(product.sizes?.[0] || null);
      setSelectedColor(product.colors?.[0] || null);
    }
  }, [open, product.sizes, product.colors]);

  const handleAddToCart = () => {
    if (!isSoldOut) {
      addToCart(product, quantity);
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl p-0 overflow-hidden" data-testid={`quickview-modal-${product.id}`}>
        <VisuallyHidden>
          <DialogTitle>{product.title}</DialogTitle>
        </VisuallyHidden>
        <div className="grid md:grid-cols-2 gap-0">
          <div className={`aspect-square bg-gray-100 relative ${isSoldOut ? 'opacity-60' : ''}`}>
            <img 
              src={product.image} 
              alt={product.title}
              className={`w-full h-full object-cover ${isSoldOut ? 'grayscale' : ''}`}
            />
            {isSoldOut && (
              <span className="absolute top-3 left-3 bg-gray-800 text-white text-xs font-bold px-3 py-1.5 uppercase tracking-wider">
                Sold Out
              </span>
            )}
            {!isSoldOut && product.isNew && (
              <span className="absolute top-3 left-3 bg-primary text-white text-xs font-bold px-3 py-1.5 uppercase tracking-wider">
                New Arrival
              </span>
            )}
            {product.mrp && (
              <span className="absolute top-3 right-3 bg-red-500 text-white text-xs font-bold px-3 py-1.5 uppercase tracking-wider">
                Sale
              </span>
            )}
          </div>

          <div className="p-6 flex flex-col">
            <div className="text-xs text-muted-foreground mb-1 uppercase tracking-wide">
              {product.category}
            </div>
            <h2 className="font-serif text-xl font-bold text-primary mb-2">
              {product.title}
            </h2>
            
            <div className="flex items-baseline gap-2 mb-4">
              <span className="font-bold text-2xl">${product.price.toFixed(2)}</span>
              {product.mrp && (
                <span className="text-base text-muted-foreground line-through">${product.mrp.toFixed(2)}</span>
              )}
            </div>

            {product.description && (
              <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                {product.description}
              </p>
            )}

            {product.sizes && product.sizes.length > 0 && (
              <div className="mb-4">
                <h4 className="text-sm font-medium mb-2">Size</h4>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-3 py-1.5 text-xs border rounded transition-colors ${
                        selectedSize === size 
                          ? 'bg-primary text-white border-primary' 
                          : 'border-gray-300 hover:border-primary'
                      }`}
                      data-testid={`quickview-size-${size}`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {product.colors && product.colors.length > 0 && (
              <div className="mb-4">
                <h4 className="text-sm font-medium mb-2">Color</h4>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-3 py-1.5 text-xs border rounded transition-colors ${
                        selectedColor === color 
                          ? 'bg-primary text-white border-primary' 
                          : 'border-gray-300 hover:border-primary'
                      }`}
                      data-testid={`quickview-color-${color}`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-auto space-y-3">
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium">Quantity:</span>
                <div className="flex items-center border rounded">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 hover:bg-gray-100 transition-colors"
                    disabled={isSoldOut}
                    data-testid="quickview-quantity-decrease"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-10 text-center text-sm" data-testid="quickview-quantity">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(Math.min(maxStock, quantity + 1))}
                    className="p-2 hover:bg-gray-100 transition-colors"
                    disabled={isSoldOut || quantity >= maxStock}
                    data-testid="quickview-quantity-increase"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <Button 
                onClick={handleAddToCart}
                className={`w-full h-11 ${isSoldOut ? 'bg-gray-300 text-gray-600 cursor-not-allowed' : 'bg-primary hover:bg-primary/90 text-white'}`}
                disabled={isSoldOut}
                data-testid="quickview-add-to-cart"
              >
                <ShoppingBag className="mr-2 h-4 w-4" /> {isSoldOut ? 'Sold Out' : 'Add to Cart'}
              </Button>

              <Link href={`/product/${product.id}`} onClick={() => onOpenChange(false)}>
                <Button variant="outline" className="w-full h-11" data-testid="quickview-view-details">
                  View Full Details
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

interface QuickViewButtonProps {
  product: Product;
  compact?: boolean;
}

export function QuickViewButton({ product, compact = false }: QuickViewButtonProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setOpen(true);
        }}
        className={`absolute bg-white/90 hover:bg-white rounded-full shadow-md transition-all opacity-0 group-hover:opacity-100 z-10 ${
          compact 
            ? 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-2' 
            : 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-3'
        }`}
        data-testid={`button-quickview-${product.id}`}
        title="Quick View"
      >
        <Eye className={compact ? "h-4 w-4" : "h-5 w-5"} />
      </button>
      <ProductQuickView product={product} open={open} onOpenChange={setOpen} />
    </>
  );
}
