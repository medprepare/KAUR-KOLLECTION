import { Link, useLocation } from "wouter";
import { useState, useRef, useEffect } from "react";
import { 
  Camera, 
  Upload, 
  ArrowLeft, 
  Check,
  X,
  Loader2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";

import { useProducts } from "@/lib/product-context";

interface Category {
  id: number;
  name: string;
  slug: string;
  parentId: number | null;
}

async function compressImage(dataUrl: string, maxSize: number = 1200, quality: number = 0.7): Promise<string> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      
      let width = img.width;
      let height = img.height;
      
      if (width > height) {
        if (width > maxSize) {
          height = height * (maxSize / width);
          width = maxSize;
        }
      } else {
        if (height > maxSize) {
          width = width * (maxSize / height);
          height = maxSize;
        }
      }
      
      canvas.width = width;
      canvas.height = height;
      
      if (ctx) {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);
        const compressed = canvas.toDataURL('image/jpeg', quality);
        resolve(compressed);
      } else {
        resolve(dataUrl);
      }
    };
    img.src = dataUrl;
  });
}

export default function AdminAddProduct() {
  const [location, setLocation] = useLocation();
  const { toast } = useToast();
  const { addProduct } = useProducts();
  
  // Camera / Image State
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [isFeatured, setIsFeatured] = useState(false);
  const [isNew, setIsNew] = useState(false);
  const [stock, setStock] = useState("1");
  const [categories, setCategories] = useState<Category[]>([]);
  const [isSaving, setIsSaving] = useState(false);

  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    async function fetchCategories() {
      try {
        const response = await fetch('/api/categories');
        if (response.ok) {
          const data = await response.json();
          setCategories(data);
        }
      } catch (error) {
        console.error('Failed to fetch categories:', error);
      }
    }
    fetchCategories();
  }, []);

  const startCamera = async () => {
    setIsCameraOpen(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' } 
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Error accessing camera:", err);
      toast({
        title: "Camera Error",
        description: "Could not access camera. Please use upload instead.",
        variant: "destructive"
      });
      setIsCameraOpen(false);
    }
  };

  const capturePhoto = async () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      
      const context = canvas.getContext('2d');
      if (context) {
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
        
        const rawDataUrl = canvas.toDataURL('image/jpeg', 1);
        const compressedDataUrl = await compressImage(rawDataUrl);
        setImagePreview(compressedDataUrl);
        
        const stream = video.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
        setIsCameraOpen(false);
        
        toast({
          title: "Photo Captured",
          description: "Image captured and optimized for storage.",
        });
      }
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
    }
    setIsCameraOpen(false);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const rawDataUrl = reader.result as string;
        const compressedDataUrl = await compressImage(rawDataUrl);
        setImagePreview(compressedDataUrl);
        toast({
          title: "Image Uploaded",
          description: "Image optimized for storage.",
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!imagePreview) {
      toast({
        title: "Image Required",
        description: "Please take a photo or upload an image for the product.",
        variant: "destructive"
      });
      return;
    }

    if (!title || !price || !category) {
      toast({
        title: "Missing Fields",
        description: "Please fill in title, price, and category.",
        variant: "destructive"
      });
      return;
    }

    setIsSaving(true);
    
    try {
      await addProduct({
        title,
        price: parseFloat(price),
        category,
        description,
        image: imagePreview,
        isFeatured,
        isNew,
        sizes: ['S', 'M', 'L', 'XL'],
        colors: [],
        stock: parseInt(stock) || 1
      });
      setLocation('/admin/products');
    } catch (error) {
      setIsSaving(false);
      toast({
        title: "Save Failed",
        description: "Could not save product. Please try again.",
        variant: "destructive"
      });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <Link href="/admin">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h1 className="text-2xl font-bold text-gray-900">Add New Product</h1>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-sm border border-border p-6 space-y-8">
          
          {/* Image Section */}
          <div className="space-y-4">
            <Label className="text-base font-bold">Product Image</Label>
            
            <div className="border-2 border-dashed border-gray-200 rounded-lg p-4 flex flex-col items-center justify-center min-h-[300px] bg-gray-50 relative overflow-hidden">
              {isCameraOpen ? (
                <div className="absolute inset-0 bg-black flex flex-col items-center justify-center">
                  <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
                  <div className="absolute bottom-4 flex gap-4">
                     <Button type="button" onClick={capturePhoto} size="lg" className="rounded-full h-16 w-16 bg-white border-4 border-gray-300"></Button>
                     <Button type="button" onClick={stopCamera} variant="destructive" size="icon" className="rounded-full"><X /></Button>
                  </div>
                </div>
              ) : imagePreview ? (
                <div className="relative w-full h-full">
                   <img src={imagePreview} alt="Preview" className="w-full h-full object-contain" />
                   <Button 
                     type="button" 
                     variant="secondary" 
                     size="sm" 
                     className="absolute top-2 right-2"
                     onClick={() => setImagePreview(null)}
                   >
                     Change
                   </Button>
                </div>
              ) : (
                <div className="text-center space-y-4">
                  <div className="flex gap-4 justify-center">
                    <Button type="button" onClick={startCamera} className="bg-primary text-white">
                      <Camera className="mr-2 h-4 w-4" /> Take Photo
                    </Button>
                    <div className="relative">
                      <input 
                        type="file" 
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" 
                        accept="image/*"
                        onChange={handleFileUpload}
                      />
                      <Button type="button" variant="outline">
                        <Upload className="mr-2 h-4 w-4" /> Upload
                      </Button>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Photos taken will be automatically processed to remove background.
                  </p>
                </div>
              )}
              <canvas ref={canvasRef} className="hidden" />
            </div>
          </div>

          {/* Details Section */}
          <div className="grid gap-6">
            <div className="grid gap-2">
              <Label htmlFor="title">Product Title</Label>
              <Input 
                id="title" 
                placeholder="e.g. Maroon Velvet Suit" 
                required 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="grid gap-2">
                <Label htmlFor="category">Category</Label>
                <Select required value={category} onValueChange={setCategory}>
                  <SelectTrigger data-testid="select-product-category">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.length === 0 ? (
                      <div className="px-2 py-4 text-sm text-muted-foreground text-center">
                        No categories yet - add some in Categories
                      </div>
                    ) : (
                      categories.map(cat => (
                        <SelectItem key={cat.id} value={cat.slug}>
                          {cat.parentId ? `  └ ${cat.name}` : cat.name}
                        </SelectItem>
                      ))
                    )}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="price">Price ($)</Label>
                <Input 
                  id="price" 
                  type="number" 
                  placeholder="0.00" 
                  required 
                  step="0.01" 
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="stock">Stock Quantity</Label>
                <Input 
                  id="stock" 
                  type="number" 
                  placeholder="1" 
                  required 
                  min="0"
                  value={stock}
                  onChange={(e) => setStock(e.target.value)}
                  data-testid="input-product-stock"
                />
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="description">Description</Label>
              <Textarea 
                id="description" 
                placeholder="Product description..." 
                className="h-32" 
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <div className="grid gap-4">
              <Label>Options</Label>
              <div className="flex gap-6">
                 <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="featured" 
                      checked={isFeatured}
                      onCheckedChange={(checked) => setIsFeatured(checked as boolean)}
                    />
                    <Label htmlFor="featured">Featured Product</Label>
                 </div>
                 <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="new" 
                      checked={isNew}
                      onCheckedChange={(checked) => setIsNew(checked as boolean)}
                    />
                    <Label htmlFor="new">New Arrival</Label>
                 </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-4">
            <Button type="button" variant="outline" onClick={() => setLocation('/admin')} disabled={isSaving}>Cancel</Button>
            <Button type="submit" className="bg-primary text-white min-w-[150px]" disabled={isSaving}>
              {isSaving ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                'Save Product'
              )}
            </Button>
          </div>

        </form>
      </div>
    </div>
  );
}
