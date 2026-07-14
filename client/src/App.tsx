import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Layout from "@/components/layout";
import Home from "@/pages/home";
import CategoryPage from "@/pages/category";
import ProductPage from "@/pages/product";
import CartPage from "@/pages/cart";
import AdminDashboard from "@/pages/admin-dashboard";
import AdminAddProduct from "@/pages/admin-add-product";
import AdminProducts from "@/pages/admin-products";
import AdminCategories from "@/pages/admin-categories";
import AdminOrders from "@/pages/admin-orders";
import AdminSettings from "@/pages/admin-settings";
import AdminLogin from "@/pages/admin-login";
import CheckoutSuccess from "@/pages/checkout-success";
import { CartProvider } from "@/lib/cart-context";
import { AuthProvider, ProtectedRoute } from "@/lib/auth";
import { ProductProvider } from "@/lib/product-context";
import { CategoriesProvider } from "@/lib/categories-context";

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/category/:slug" component={CategoryPage} />
        <Route path="/product/:id" component={ProductPage} />
        <Route path="/cart" component={CartPage} />
        <Route path="/checkout/success" component={CheckoutSuccess} />
        
        {/* Admin Routes */}
        <Route path="/admin/login" component={AdminLogin} />
        <Route path="/admin">
          <ProtectedRoute component={AdminDashboard} />
        </Route>
        <Route path="/admin/add-product">
          <ProtectedRoute component={AdminAddProduct} />
        </Route>
        <Route path="/admin/products">
          <ProtectedRoute component={AdminProducts} />
        </Route>
        <Route path="/admin/categories">
          <ProtectedRoute component={AdminCategories} />
        </Route>
        <Route path="/admin/orders">
          <ProtectedRoute component={AdminOrders} />
        </Route>
        <Route path="/admin/settings">
          <ProtectedRoute component={AdminSettings} />
        </Route>
        
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <CategoriesProvider>
          <ProductProvider>
            <CartProvider>
              <TooltipProvider>
                <Toaster />
                <Router />
              </TooltipProvider>
            </CartProvider>
          </ProductProvider>
        </CategoriesProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
