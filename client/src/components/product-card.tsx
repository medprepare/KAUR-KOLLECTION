import { Link } from "wouter";
import { Product } from "@/lib/data";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { QuickViewButton } from "./product-quick-view";

interface ProductCardProps {
  product: Product;
  compact?: boolean;
}

export function ProductCard({ product, compact = false }: ProductCardProps) {
  const { addToCart } = useCart();
  const isSoldOut = (product.stock ?? 1) === 0;

  if (compact) {
    return (
      <Card className={`group overflow-hidden border-none shadow-sm hover:shadow-md transition-all duration-300 bg-white ${isSoldOut ? 'opacity-60' : ''}`} data-testid={`card-product-${product.id}`}>
        <div className="aspect-[3/4] overflow-hidden bg-gray-100 relative cursor-pointer">
          <Link href={`/product/${product.id}`}>
            <img 
              src={product.image} 
              alt={product.title}
              className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${isSoldOut ? 'grayscale' : ''}`}
            />
          </Link>
          <QuickViewButton product={product} compact />
          {isSoldOut && (
            <span className="absolute top-1 left-1 bg-gray-800 text-white text-[8px] font-bold px-1.5 py-0.5 uppercase tracking-wider">
              Sold Out
            </span>
          )}
          {!isSoldOut && product.isNew && (
            <span className="absolute top-1 left-1 bg-primary text-white text-[8px] font-bold px-1.5 py-0.5 uppercase tracking-wider">
              New
            </span>
          )}
          {product.mrp && (
            <span className="absolute top-1 right-1 bg-red-500 text-white text-[8px] font-bold px-1.5 py-0.5 uppercase tracking-wider">
              Sale
            </span>
          )}
        </div>
        <CardContent className="p-2">
          <Link href={`/product/${product.id}`}>
            <h3 className="font-medium text-xs mb-1 line-clamp-1 group-hover:text-primary transition-colors cursor-pointer">
              {product.title}
            </h3>
          </Link>
          <div className="flex items-baseline gap-1">
            <span className="font-bold text-sm">${product.price.toFixed(2)}</span>
            {product.mrp && (
              <span className="text-[10px] text-muted-foreground line-through">${product.mrp.toFixed(2)}</span>
            )}
          </div>
        </CardContent>
        <CardFooter className="p-2 pt-0">
          <Button 
            onClick={(e) => {
              e.preventDefault();
              if (!isSoldOut) addToCart(product, 1);
            }}
            className={`w-full transition-all text-xs h-7 ${isSoldOut ? 'bg-gray-200 text-gray-500 border-gray-300 cursor-not-allowed' : 'bg-transparent border border-primary text-primary hover:bg-primary hover:text-white'}`}
            size="sm"
            disabled={isSoldOut}
            data-testid={`button-add-cart-${product.id}`}
          >
            <ShoppingBag className="h-3 w-3 mr-1" /> {isSoldOut ? 'Sold Out' : 'Add'}
          </Button>
        </CardFooter>
      </Card>
    );
  }

  return (
    <Card className={`group overflow-hidden border-none shadow-sm hover:shadow-md transition-all duration-300 bg-white ${isSoldOut ? 'opacity-60' : ''}`} data-testid={`card-product-${product.id}`}>
      <div className="aspect-[3/4] overflow-hidden bg-gray-100 relative cursor-pointer">
        <Link href={`/product/${product.id}`}>
          <img 
            src={product.image} 
            alt={product.title}
            className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${isSoldOut ? 'grayscale' : ''}`}
          />
        </Link>
        <QuickViewButton product={product} />
        {isSoldOut && (
          <span className="absolute top-2 left-2 bg-gray-800 text-white text-[10px] font-bold px-2 py-1 uppercase tracking-wider">
            Sold Out
          </span>
        )}
        {!isSoldOut && product.isNew && (
          <span className="absolute top-2 left-2 bg-primary text-white text-[10px] font-bold px-2 py-1 uppercase tracking-wider">
            New Arrival
          </span>
        )}
        {product.mrp && (
          <span className="absolute top-2 right-2 bg-red-500 text-white text-[10px] font-bold px-2 py-1 uppercase tracking-wider">
            Sale
          </span>
        )}
      </div>
      <CardContent className="p-4">
        <div className="text-xs text-muted-foreground mb-1 uppercase tracking-wide">{product.category}</div>
        <Link href={`/product/${product.id}`}>
          <h3 className="font-medium text-base mb-2 line-clamp-1 group-hover:text-primary transition-colors cursor-pointer">
            {product.title}
          </h3>
        </Link>
        <div className="flex items-baseline gap-2">
          <span className="font-bold text-lg">${product.price.toFixed(2)}</span>
          {product.mrp && (
            <span className="text-sm text-muted-foreground line-through">${product.mrp.toFixed(2)}</span>
          )}
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button 
          onClick={() => !isSoldOut && addToCart(product, 1)}
          className={`w-full transition-all ${isSoldOut ? 'bg-gray-200 text-gray-500 border-gray-300 cursor-not-allowed' : 'bg-transparent border border-primary text-primary hover:bg-primary hover:text-white'}`}
          size="sm"
          disabled={isSoldOut}
          data-testid={`button-add-cart-${product.id}`}
        >
          <ShoppingBag className="h-4 w-4 mr-2" /> {isSoldOut ? 'Sold Out' : 'Add to Cart'}
        </Button>
      </CardFooter>
    </Card>
  );
}
