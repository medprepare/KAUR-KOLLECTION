import { useState, useEffect, useRef } from "react";
import { 
  Search,
  Eye,
  Truck,
  MapPin,
  Mail,
  Phone,
  Calendar,
  DollarSign,
  Printer
} from "lucide-react";
import Invoice from "@/components/invoice";
import PackingSlip from "@/components/packing-slip";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/api";
import { AdminLayout } from "@/components/admin-layout";

interface ShippingAddress {
  line1: string;
  line2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

interface OrderItem {
  id: string;
  title: string;
  price: number;
  quantity: number;
  image?: string;
  selectedSize?: string;
  selectedColor?: string;
}

interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: ShippingAddress;
  items: OrderItem[];
  subtotal: string;
  shipping: string;
  total: string;
  status: string;
  stripePaymentIntentId: string;
  createdAt: string;
}

export default function AdminOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [invoiceOrder, setInvoiceOrder] = useState<Order | null>(null);
  const [packingSlipOrder, setPackingSlipOrder] = useState<Order | null>(null);
  const invoiceRef = useRef<HTMLDivElement>(null);
  const packingSlipRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const handlePrintInvoice = (order: Order) => {
    setPackingSlipOrder(null);
    setInvoiceOrder(order);
    setTimeout(() => {
      window.print();
    }, 100);
  };

  const handlePrintPackingSlip = (order: Order) => {
    setInvoiceOrder(null);
    setPackingSlipOrder(order);
    setTimeout(() => {
      window.print();
    }, 100);
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  async function fetchOrders() {
    try {
      const response = await apiRequest('GET', '/api/orders');
      const data = await response.json();
      setOrders(data);
    } catch (error) {
      console.error('Failed to fetch orders:', error);
      toast({
        title: "Error",
        description: "Failed to load orders",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  }

  async function toggleStatus(orderId: string, currentStatus: string) {
    const newStatus = currentStatus === 'shipped' ? 'not_fulfilled' : 'shipped';
    try {
      await apiRequest('PATCH', `/api/orders/${orderId}/status`, { status: newStatus });
      setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
      toast({
        title: "Status Updated",
        description: `Order marked as ${newStatus === 'shipped' ? 'Shipped' : 'Not Fulfilled'}`,
      });
    } catch (error) {
      console.error('Failed to update status:', error);
      toast({
        title: "Error",
        description: "Failed to update order status",
        variant: "destructive"
      });
    }
  }

  const filteredOrders = orders.filter(order => 
    order.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.customerEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-AU', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <AdminLayout>
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Orders</h1>
            <p className="text-muted-foreground">Manage customer orders</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-border overflow-hidden">
          <div className="p-4 border-b border-border">
            <div className="relative max-w-sm">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search by name, email, or order ID..." 
                className="pl-8"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                data-testid="input-search-orders"
              />
            </div>
          </div>
          
          {loading ? (
            <div className="p-8 text-center text-muted-foreground">Loading orders...</div>
          ) : filteredOrders.length === 0 ? (
            <div className="p-8 text-center text-muted-foreground">
              {orders.length === 0 ? "No orders yet" : "No orders match your search"}
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Order ID</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Total</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredOrders.map((order) => (
                  <TableRow key={order.id} data-testid={`row-order-${order.id}`}>
                    <TableCell className="font-mono text-sm">
                      #{order.id.slice(0, 8).toUpperCase()}
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium">{order.customerName}</p>
                        <p className="text-xs text-muted-foreground">{order.customerEmail}</p>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm">
                      {formatDate(order.createdAt)}
                    </TableCell>
                    <TableCell>
                      <Badge 
                        className={`cursor-pointer shadow-none ${
                          order.status === 'shipped' 
                            ? 'bg-green-100 text-green-800 hover:bg-green-200' 
                            : 'bg-red-100 text-red-800 hover:bg-red-200'
                        }`}
                        onClick={() => toggleStatus(order.id, order.status)}
                        data-testid={`badge-status-${order.id}`}
                      >
                        {order.status === 'shipped' ? 'SHIPPED' : 'NOT FULFILLED'}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right font-bold">
                      ${parseFloat(order.total).toFixed(2)}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => setSelectedOrder(order)}
                          data-testid={`button-view-order-${order.id}`}
                        >
                          <Eye className="h-4 w-4 mr-1" /> View
                        </Button>
                        <Button 
                          variant="outline"
                          size="sm"
                          onClick={() => handlePrintPackingSlip(order)}
                          data-testid={`button-print-packing-slip-${order.id}`}
                        >
                          <Printer className="h-4 w-4 mr-1" /> Packing
                        </Button>
                        <Button 
                          variant="outline"
                          size="sm"
                          onClick={() => handlePrintInvoice(order)}
                          data-testid={`button-print-invoice-${order.id}`}
                        >
                          <Printer className="h-4 w-4 mr-1" /> Invoice
                        </Button>
                        <Button 
                          variant={order.status === 'shipped' ? 'outline' : 'default'}
                          size="sm"
                          onClick={() => toggleStatus(order.id, order.status)}
                          className={order.status === 'shipped' ? '' : 'bg-green-600 hover:bg-green-700'}
                          data-testid={`button-toggle-status-${order.id}`}
                        >
                          <Truck className="h-4 w-4 mr-1" />
                          {order.status === 'shipped' ? 'Mark Unfulfilled' : 'Mark Shipped'}
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </div>

        <Dialog open={!!selectedOrder} onOpenChange={() => setSelectedOrder(null)}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center justify-between">
                <span>Order #{selectedOrder?.id.slice(0, 8).toUpperCase()}</span>
                <Badge 
                  className={`shadow-none ${
                    selectedOrder?.status === 'shipped' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                  }`}
                >
                  {selectedOrder?.status === 'shipped' ? 'SHIPPED' : 'NOT FULFILLED'}
                </Badge>
              </DialogTitle>
            </DialogHeader>
            
            {selectedOrder && (
              <div className="space-y-6 mt-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="font-semibold mb-2 flex items-center gap-2">
                      <Calendar className="h-4 w-4" /> Order Date
                    </h3>
                    <p className="text-sm">{formatDate(selectedOrder.createdAt)}</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="font-semibold mb-2 flex items-center gap-2">
                      <DollarSign className="h-4 w-4" /> Total
                    </h3>
                    <p className="text-2xl font-bold text-primary">
                      ${parseFloat(selectedOrder.total).toFixed(2)}
                    </p>
                  </div>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-semibold mb-3">Customer Details</h3>
                  <div className="space-y-2 text-sm">
                    <p className="font-medium text-base">{selectedOrder.customerName}</p>
                    <p className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      {selectedOrder.customerEmail}
                    </p>
                    {selectedOrder.customerPhone && (
                      <p className="flex items-center gap-2">
                        <Phone className="h-4 w-4 text-muted-foreground" />
                        {selectedOrder.customerPhone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <MapPin className="h-4 w-4" /> Shipping Address
                  </h3>
                  <div className="text-sm">
                    <p>{selectedOrder.shippingAddress.line1}</p>
                    {selectedOrder.shippingAddress.line2 && (
                      <p>{selectedOrder.shippingAddress.line2}</p>
                    )}
                    <p>
                      {selectedOrder.shippingAddress.city}, {selectedOrder.shippingAddress.state} {selectedOrder.shippingAddress.postalCode}
                    </p>
                    <p>{selectedOrder.shippingAddress.country}</p>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-3">Items Ordered</h3>
                  <div className="border border-border rounded-lg overflow-hidden">
                    {selectedOrder.items.map((item: OrderItem, index: number) => (
                      <div 
                        key={index} 
                        className="flex items-center gap-4 p-3 border-b border-border last:border-0"
                      >
                        {item.image && (
                          <img 
                            src={item.image} 
                            alt={item.title} 
                            className="w-16 h-16 object-cover rounded"
                          />
                        )}
                        <div className="flex-1">
                          <p className="font-medium">{item.title}</p>
                          <p className="text-sm text-muted-foreground">
                            Qty: {item.quantity}
                            {item.selectedSize && ` • Size: ${item.selectedSize}`}
                            {item.selectedColor && ` • Color: ${item.selectedColor}`}
                          </p>
                        </div>
                        <p className="font-bold">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  <Button 
                    className="flex-1"
                    variant={selectedOrder.status === 'shipped' ? 'outline' : 'default'}
                    onClick={() => {
                      toggleStatus(selectedOrder.id, selectedOrder.status);
                      setSelectedOrder(prev => prev ? { ...prev, status: prev.status === 'shipped' ? 'not_fulfilled' : 'shipped' } : null);
                    }}
                  >
                    <Truck className="h-4 w-4 mr-2" />
                    {selectedOrder.status === 'shipped' ? 'Mark as Not Fulfilled' : 'Mark as Shipped'}
                  </Button>
                  <Button variant="outline" onClick={() => setSelectedOrder(null)}>
                    Close
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>

        {invoiceOrder && (
          <div className="hidden print:block fixed inset-0 bg-white z-50">
            <Invoice ref={invoiceRef} order={invoiceOrder} />
          </div>
        )}

        {packingSlipOrder && (
          <div className="hidden print:block fixed inset-0 bg-white z-50">
            <PackingSlip ref={packingSlipRef} order={packingSlipOrder} />
          </div>
        )}
    </AdminLayout>
  );
}
