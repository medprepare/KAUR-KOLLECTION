import { useRoute, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart-context";
import { useState, useEffect } from "react";
import { Minus, Plus, Star, ShoppingBag, Heart, Share2 } from "lucide-react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useProducts } from "@/lib/product-context";

export default function ProductPage() {
  const [, params] = useRoute("/product/:id");
  const { addToCart } = useCart();
  const { toast } = useToast();
  const { products } = useProducts();
  
  const product = products.find(p => p.id === params?.id);
  const isSoldOut = (product?.stock ?? 1) === 0;

  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState<string | undefined>(product?.sizes?.[0]);
  const [selectedColor, setSelectedColor] = useState<string | undefined>(product?.colors?.[0]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [params?.id]);

  if (!product) return <div className="p-20 text-center">Product not found</div>;

  const handleAddToCart = () => {
    if (!isSoldOut) {
      addToCart(product, quantity, selectedSize, selectedColor);
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
        {/* Image Section */}
        <div className="space-y-4">
          <div className="aspect-[3/4] bg-gray-100 rounded-sm overflow-hidden relative">
            <img 
              src={product.image} 
              alt={product.title} 
              className={`w-full h-full object-cover ${isSoldOut ? 'grayscale opacity-70' : ''}`}
            />
            {isSoldOut && (
              <span className="absolute top-4 left-4 bg-gray-800 text-white text-xs font-bold px-3 py-1 uppercase tracking-wider">
                Sold Out
              </span>
            )}
            {!isSoldOut && product.isNew && (
              <span className="absolute top-4 left-4 bg-primary text-white text-xs font-bold px-3 py-1 uppercase tracking-wider">
                New
              </span>
            )}
          </div>
          <div className="grid grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="aspect-square bg-gray-100 rounded-sm overflow-hidden cursor-pointer opacity-70 hover:opacity-100 transition-opacity">
                 <img src={product.image} className="w-full h-full object-cover" alt="Thumbnail" />
              </div>
            ))}
          </div>
        </div>

        {/* Details Section */}
        <div>
          <div className="mb-2 text-sm text-primary font-medium uppercase tracking-wide">
            {product.category}
          </div>
          <h1 className="font-serif text-3xl md:text-4xl font-bold mb-4 text-foreground">
            {product.title}
          </h1>
          
          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-baseline gap-3">
              <span className="text-2xl font-bold">${product.price.toFixed(2)}</span>
              {product.mrp && (
                <span className="text-lg text-muted-foreground line-through">${product.mrp.toFixed(2)}</span>
              )}
            </div>
            {product.mrp && (
              <span className="text-xs font-bold text-green-600 bg-green-100 px-2 py-1 rounded-full">
                Save ${(product.mrp - product.price).toFixed(2)}
              </span>
            )}
          </div>

          <div className="prose prose-sm text-muted-foreground mb-8">
            <p>{product.description}</p>
          </div>

          {/* Size Selector */}
          {product.sizes && product.sizes.length > 0 && (
            <div className="mb-6">
              <div className="flex justify-between items-center mb-2">
                <Label className="text-sm font-bold uppercase">Size</Label>
                <button className="text-xs text-muted-foreground underline">Size Guide</button>
              </div>
              <RadioGroup 
                value={selectedSize} 
                onValueChange={setSelectedSize} 
                className="flex gap-3"
              >
                {product.sizes.map(size => (
                  <div key={size}>
                    <RadioGroupItem value={size} id={`size-${size}`} className="peer sr-only" />
                    <Label 
                      htmlFor={`size-${size}`}
                      className="flex h-10 w-10 items-center justify-center rounded-md border border-input bg-background peer-data-[state=checked]:border-primary peer-data-[state=checked]:text-primary cursor-pointer hover:bg-secondary/10"
                    >
                      {size}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </div>
          )}

          {/* Color Selector */}
          {product.colors && product.colors.length > 0 && (
            <div className="mb-8">
              <Label className="text-sm font-bold uppercase mb-2 block">Color</Label>
              <RadioGroup 
                value={selectedColor} 
                onValueChange={setSelectedColor} 
                className="flex gap-3"
              >
                {product.colors.map(color => (
                  <div key={color}>
                    <RadioGroupItem value={color} id={`color-${color}`} className="peer sr-only" />
                    <Label 
                      htmlFor={`color-${color}`}
                      className="block h-8 w-8 rounded-full border-2 border-transparent peer-data-[state=checked]:ring-2 peer-data-[state=checked]:ring-primary peer-data-[state=checked]:ring-offset-2 cursor-pointer"
                      style={{ backgroundColor: color.toLowerCase().replace(' ', '') }}
                      title={color}
                    />
                  </div>
                ))}
              </RadioGroup>
            </div>
          )}

          {/* Quantity & Actions */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <div className="flex items-center border border-input rounded-md h-12 w-32">
              <button 
                className="w-10 h-full flex items-center justify-center hover:bg-secondary/20"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
              >
                <Minus className="h-4 w-4" />
              </button>
              <div className="flex-1 text-center font-medium">{quantity}</div>
              <button 
                className="w-10 h-full flex items-center justify-center hover:bg-secondary/20"
                onClick={() => setQuantity(quantity + 1)}
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
            
            <Button 
              onClick={handleAddToCart}
              className={`flex-1 h-12 text-base ${isSoldOut ? 'bg-gray-300 text-gray-600 cursor-not-allowed' : 'bg-primary hover:bg-primary/90 text-white'}`}
              disabled={isSoldOut}
            >
              <ShoppingBag className="mr-2 h-5 w-5" /> {isSoldOut ? 'Sold Out' : 'Add to Cart'}
            </Button>

            <Button variant="outline" size="icon" className="h-12 w-12">
              <Heart className="h-5 w-5" />
            </Button>
          </div>

          {/* Info Tabs */}
          <div className="border-t border-border pt-6 space-y-4">
             <div className="flex gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-2"><Share2 className="h-4 w-4" /> Share</span>
                <span>SKU: SS-{product.id.padStart(4, '0')}</span>
             </div>
             <div className="bg-secondary/10 p-4 rounded-md text-sm">
               <p className="font-bold mb-1 text-primary">Complimentary Shipping in Sydney</p>
               <p className="text-muted-foreground">On orders over $150. International shipping available.</p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
