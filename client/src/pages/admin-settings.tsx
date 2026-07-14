import { 
  Save,
  Lock
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/lib/auth";
import { useState } from "react";
import { AdminLayout } from "@/components/admin-layout";

export default function AdminSettings() {
  const { toast } = useToast();
  const { changePassword } = useAuth();
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Settings Saved",
      description: "Store configuration has been updated.",
    });
  };

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    const success = changePassword(oldPassword, newPassword);
    if (success) {
      setOldPassword("");
      setNewPassword("");
    }
  };

  return (
    <AdminLayout>
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Settings</h1>
            <p className="text-muted-foreground">Configure your store preferences</p>
          </div>
        </div>

        <div className="max-w-2xl space-y-6">
          
          <form onSubmit={handleSave} className="space-y-6">
            <div className="bg-card rounded-lg shadow-sm border border-border p-6 space-y-6">
              <h2 className="font-bold text-lg">General Information</h2>
              
              <div className="grid gap-2">
                <Label htmlFor="storeName">Store Name</Label>
                <Input id="storeName" defaultValue="Kaur Kollection" />
              </div>
              
              <div className="grid gap-2">
                <Label htmlFor="email">Contact Email</Label>
                <Input id="email" type="email" defaultValue="contact@kaurkollection.com.au" />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="phone">WhatsApp / Phone</Label>
                <Input id="phone" defaultValue="0430 056 254" />
              </div>
            </div>

            <div className="bg-card rounded-lg shadow-sm border border-border p-6 space-y-6">
              <h2 className="font-bold text-lg">Shipping & Delivery</h2>
              
              <div className="grid gap-2">
                <Label htmlFor="shippingFee">Flat Rate Shipping ($)</Label>
                <Input id="shippingFee" type="number" defaultValue="10.00" />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="freeShipping">Free Shipping Threshold ($)</Label>
                <Input id="freeShipping" type="number" defaultValue="150.00" />
              </div>
            </div>

            <div className="bg-card rounded-lg shadow-sm border border-border p-6 space-y-6">
              <h2 className="font-bold text-lg">Storefront</h2>
              
              <div className="grid gap-2">
                <Label htmlFor="banner">Announcement Banner</Label>
                <Textarea id="banner" defaultValue="FREE SHIPPING ON ORDERS OVER $150 | WORLDWIDE SHIPPING AVAILABLE" />
              </div>

              <div className="flex items-center justify-between">
                 <div className="space-y-0.5">
                   <Label>Maintenance Mode</Label>
                   <p className="text-sm text-muted-foreground">Temporarily disable the public storefront</p>
                 </div>
                 <Switch />
              </div>
            </div>

            <div className="flex justify-end">
              <Button type="submit" size="lg" className="bg-primary text-primary-foreground">
                <Save className="mr-2 h-4 w-4" /> Save Changes
              </Button>
            </div>
          </form>

          {/* Security Section */}
          <div className="bg-card rounded-lg shadow-sm border border-border p-6 space-y-6">
            <div className="flex items-center gap-2 mb-4">
              <Lock className="h-5 w-5 text-primary" />
              <h2 className="font-bold text-lg">Admin Security</h2>
            </div>
            
            <form onSubmit={handlePasswordChange} className="space-y-4">
              <div className="grid gap-2">
                <Label htmlFor="currentPass">Current Password</Label>
                <Input 
                  id="currentPass" 
                  type="password" 
                  value={oldPassword}
                  onChange={(e) => setOldPassword(e.target.value)}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="newPass">New Password</Label>
                <Input 
                  id="newPass" 
                  type="password" 
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                />
              </div>
              <Button type="submit" variant="secondary">
                Update Password
              </Button>
            </form>
          </div>

        </div>
    </AdminLayout>
  );
}
