import { useRoute, Link } from "wouter";
import { ProductCard } from "@/components/product-card";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { 
  Sheet, 
  SheetContent, 
  SheetTrigger,
  SheetHeader,
  SheetTitle
} from "@/components/ui/sheet";
import { Filter, SlidersHorizontal } from "lucide-react";
import { useState, useEffect } from "react";
import { useProducts } from "@/lib/product-context";

interface Category {
  id: number;
  name: string;
  slug: string;
  parentId: number | null;
}

export default function CategoryPage() {
  const [, params] = useRoute("/category/:slug");
  const { products } = useProducts();
  const slug = params?.slug;
  const [categories, setCategories] = useState<Category[]>([]);
  const [categoryName, setCategoryName] = useState<string>('');

  useEffect(() => {
    window.scrollTo(0, 0);
    async function fetchCategories() {
      try {
        const response = await fetch('/api/categories');
        if (response.ok) {
          const data = await response.json();
          setCategories(data);
          const found = data.find((c: Category) => c.slug === slug);
          if (found) {
            setCategoryName(found.name);
          }
        }
      } catch (error) {
        console.error('Failed to fetch categories:', error);
      }
    }
    fetchCategories();
  }, [slug]);

  const title = categoryName || (slug === 'all' ? 'All Products' : 'Collection');

  const maxPrice = Math.max(10000, ...products.map(p => p.price));
  const [priceRange, setPriceRange] = useState([0, maxPrice]);

  const filteredProducts = products.filter(p => {
    if (slug && slug !== 'all' && p.category !== slug) return false;
    const productPrice = typeof p.price === 'string' ? parseFloat(p.price) : p.price;
    if (productPrice < priceRange[0] || productPrice > priceRange[1]) return false;
    return true;
  });

  const FilterContent = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-sm font-semibold mb-3 text-left">Price Range</h3>
        <Slider 
          defaultValue={[0, maxPrice]} 
          max={maxPrice} 
          step={10} 
          value={priceRange}
          onValueChange={setPriceRange}
          className="mb-2"
        />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>${priceRange[0]}</span>
          <span>${priceRange[1]}</span>
        </div>
      </div>

      <div>
        <h3 className="text-sm font-semibold mb-3 text-left">Size</h3>
        <div className="space-y-1.5">
          {['S', 'M', 'L', 'XL', 'XXL'].map(size => (
            <div key={size} className="flex items-center space-x-2">
              <Checkbox id={`size-${size}`} className="h-3.5 w-3.5" />
              <Label htmlFor={`size-${size}`} className="text-xs">{size}</Label>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-sm font-semibold mb-3 text-left">Color</h3>
        <div className="space-y-1.5">
          {['Red', 'Blue', 'Green', 'Gold', 'Black', 'White'].map(color => (
            <div key={color} className="flex items-center space-x-2">
              <Checkbox id={`color-${color}`} className="h-3.5 w-3.5" />
              <Label htmlFor={`color-${color}`} className="text-xs">{color}</Label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="font-serif text-3xl md:text-4xl font-bold text-primary mb-2">{title}</h1>
        <p className="text-sm text-muted-foreground max-w-xl mx-auto">
          Explore our latest collection. Handpicked for quality and style.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Desktop Sidebar - Smaller and Left-aligned */}
        <aside className="hidden lg:block w-44 shrink-0">
          <div className="sticky top-24 text-left">
            <FilterContent />
          </div>
        </aside>

        {/* Mobile Filter & Product Grid */}
        <div className="flex-1">
          <div className="flex justify-between items-center mb-4">
            <p className="text-xs text-muted-foreground">
              Showing {filteredProducts.length} results
            </p>
            
            <div className="flex gap-2">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" size="sm" className="lg:hidden text-xs h-8">
                    <Filter className="mr-1.5 h-3 w-3" /> Filters
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-64">
                  <SheetHeader className="mb-4">
                    <SheetTitle className="text-left">Filters</SheetTitle>
                  </SheetHeader>
                  <FilterContent />
                </SheetContent>
              </Sheet>

              <Button variant="outline" size="sm" className="text-xs h-8">
                <SlidersHorizontal className="mr-1.5 h-3 w-3" /> Sort
              </Button>
            </div>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} compact />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <h3 className="text-sm font-medium text-muted-foreground">No products found within this range.</h3>
              <Button 
                variant="link" 
                onClick={() => setPriceRange([0, maxPrice])}
                className="mt-2 text-xs"
              >
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
