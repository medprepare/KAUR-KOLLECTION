import { useState, useEffect } from "react";
import { 
  Plus, 
  Trash2,
  ChevronRight,
  FolderTree
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";
import { AdminLayout } from "@/components/admin-layout";

interface Category {
  id: number;
  name: string;
  slug: string;
  parentId: number | null;
  sortOrder: number | null;
}

export default function AdminCategories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [newCategoryName, setNewCategoryName] = useState("");
  const [newCategorySlug, setNewCategorySlug] = useState("");
  const [selectedParent, setSelectedParent] = useState<string>("none");
  const { toast } = useToast();

  const parentCategories = categories.filter(c => c.parentId === null);

  const fetchCategories = async () => {
    try {
      const response = await fetch('/api/categories');
      if (response.ok) {
        const data = await response.json();
        setCategories(data);
      }
    } catch (error) {
      console.error('Failed to fetch categories:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const generateSlug = (name: string) => {
    return name.toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim();
  };

  const handleNameChange = (name: string) => {
    setNewCategoryName(name);
    setNewCategorySlug(generateSlug(name));
  };

  const handleAddCategory = async () => {
    if (!newCategoryName.trim()) {
      toast({
        title: "Error",
        description: "Please enter a category name",
        variant: "destructive"
      });
      return;
    }

    try {
      const response = await fetch('/api/categories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: newCategoryName.trim(),
          slug: newCategorySlug || generateSlug(newCategoryName),
          parentId: selectedParent === "none" ? null : parseInt(selectedParent),
          sortOrder: categories.length
        })
      });

      if (response.ok) {
        toast({
          title: "Success",
          description: "Category added successfully"
        });
        setNewCategoryName("");
        setNewCategorySlug("");
        setSelectedParent("none");
        fetchCategories();
      } else {
        const error = await response.json();
        toast({
          title: "Error",
          description: error.error || "Failed to add category",
          variant: "destructive"
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to add category",
        variant: "destructive"
      });
    }
  };

  const handleDeleteCategory = async (id: number) => {
    try {
      const response = await fetch(`/api/categories/${id}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        toast({
          title: "Success",
          description: "Category deleted successfully"
        });
        fetchCategories();
      } else {
        toast({
          title: "Error",
          description: "Failed to delete category",
          variant: "destructive"
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete category",
        variant: "destructive"
      });
    }
  };

  const getSubcategories = (parentId: number) => {
    return categories.filter(c => c.parentId === parentId);
  };

  return (
    <AdminLayout>
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Categories</h1>
            <p className="text-muted-foreground">Manage your product categories and subcategories</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Add Category Form */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Plus className="h-5 w-5" /> Add Category
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="categoryName" className="text-base font-medium">Category Name</Label>
                <Input
                  id="categoryName"
                  placeholder="e.g., Clothing, Footwear"
                  value={newCategoryName}
                  onChange={(e) => handleNameChange(e.target.value)}
                  className="h-12 text-lg"
                  data-testid="input-category-name"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="categorySlug" className="text-base font-medium">URL Slug</Label>
                <Input
                  id="categorySlug"
                  placeholder="clothing"
                  value={newCategorySlug}
                  onChange={(e) => setNewCategorySlug(e.target.value)}
                  className="h-12"
                  data-testid="input-category-slug"
                />
                <p className="text-xs text-muted-foreground">Auto-generated from name. Used in URLs.</p>
              </div>

              <div className="space-y-2">
                <Label className="text-base font-medium">Parent Category (Optional)</Label>
                <Select value={selectedParent} onValueChange={setSelectedParent}>
                  <SelectTrigger className="h-12 text-lg" data-testid="select-parent-category">
                    <SelectValue placeholder="None (Main Category)" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">None (Main Category)</SelectItem>
                    {parentCategories.map(cat => (
                      <SelectItem key={cat.id} value={cat.id.toString()}>
                        {cat.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <p className="text-xs text-muted-foreground">Leave empty to create a main category, or select a parent to create a subcategory.</p>
              </div>

              <Button 
                onClick={handleAddCategory} 
                className="w-full h-14 text-lg font-semibold mt-4"
                data-testid="button-add-category"
              >
                <Plus className="mr-2 h-5 w-5" /> Add Category
              </Button>
            </CardContent>
          </Card>

          {/* Categories List */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FolderTree className="h-5 w-5" /> Your Categories
              </CardTitle>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="text-center py-8 text-muted-foreground">Loading...</div>
              ) : parentCategories.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  <FolderTree className="h-12 w-12 mx-auto mb-4 opacity-30" />
                  <p className="text-lg mb-2">No categories yet</p>
                  <p className="text-sm">Add your first category using the form.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {parentCategories.map(parent => {
                    const subcategories = getSubcategories(parent.id);
                    return (
                      <div key={parent.id} className="border rounded-lg overflow-hidden">
                        <div className="bg-secondary/30 px-4 py-3 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-lg">{parent.name}</span>
                            <span className="text-xs text-muted-foreground bg-white px-2 py-0.5 rounded">
                              /{parent.slug}
                            </span>
                          </div>
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive hover:bg-destructive/10" data-testid={`button-delete-category-${parent.id}`}>
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>Delete "{parent.name}"?</AlertDialogTitle>
                                <AlertDialogDescription>
                                  This will also delete all subcategories under this category. This action cannot be undone.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction onClick={() => handleDeleteCategory(parent.id)} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                                  Delete
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </div>
                        
                        {subcategories.length > 0 && (
                          <div className="divide-y">
                            {subcategories.map(sub => (
                              <div key={sub.id} className="px-4 py-3 flex items-center justify-between bg-white">
                                <div className="flex items-center gap-2 pl-4">
                                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                                  <span>{sub.name}</span>
                                  <span className="text-xs text-muted-foreground">/{sub.slug}</span>
                                </div>
                                <AlertDialog>
                                  <AlertDialogTrigger asChild>
                                    <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive hover:bg-destructive/10" data-testid={`button-delete-subcategory-${sub.id}`}>
                                      <Trash2 className="h-4 w-4" />
                                    </Button>
                                  </AlertDialogTrigger>
                                  <AlertDialogContent>
                                    <AlertDialogHeader>
                                      <AlertDialogTitle>Delete "{sub.name}"?</AlertDialogTitle>
                                      <AlertDialogDescription>
                                        This action cannot be undone.
                                      </AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <AlertDialogFooter>
                                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                                      <AlertDialogAction onClick={() => handleDeleteCategory(sub.id)} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                                        Delete
                                      </AlertDialogAction>
                                    </AlertDialogFooter>
                                  </AlertDialogContent>
                                </AlertDialog>
                              </div>
                            ))}
                          </div>
                        )}
                        
                        {subcategories.length === 0 && (
                          <div className="px-4 py-2 text-sm text-muted-foreground italic bg-white">
                            No subcategories yet
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
    </AdminLayout>
  );
}
