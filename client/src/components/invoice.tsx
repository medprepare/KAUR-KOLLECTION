import { forwardRef } from "react";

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
  createdAt: string;
}

interface InvoiceProps {
  order: Order;
}

const Invoice = forwardRef<HTMLDivElement, InvoiceProps>(({ order }, ref) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-AU', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  const invoiceNumber = `INV-${order.id.slice(0, 8).toUpperCase()}`;

  return (
    <div ref={ref} className="bg-white p-8 max-w-[800px] mx-auto font-sans" style={{ fontFamily: 'Arial, sans-serif' }}>
      <style>{`
        @media print {
          body * { visibility: hidden; }
          #invoice-print, #invoice-print * { visibility: visible; }
          #invoice-print { position: absolute; left: 0; top: 0; width: 100%; }
          @page { margin: 20mm; }
        }
      `}</style>
      
      <div id="invoice-print">
        <div className="flex justify-between items-start mb-8 border-b-2 border-gray-800 pb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900" style={{ fontFamily: 'Georgia, serif' }}>
              Kaur Kollection
            </h1>
            <p className="text-gray-600 mt-1">Clothing, Homeware & Curated Living</p>
            <div className="text-sm text-gray-500 mt-3">
              <p>2/94 Kildare Road</p>
              <p>Blacktown NSW 2148</p>
              <p>Phone: 0430 056 254</p>
            </div>
          </div>
          <div className="text-right">
            <h2 className="text-2xl font-bold text-gray-800">INVOICE</h2>
            <p className="text-lg font-mono mt-2">{invoiceNumber}</p>
            <p className="text-sm text-gray-500 mt-2">Date: {formatDate(order.createdAt)}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-gray-700 mb-2 uppercase text-sm">Bill To:</h3>
            <div className="text-gray-800">
              <p className="font-semibold">{order.customerName}</p>
              <p>{order.shippingAddress.line1}</p>
              {order.shippingAddress.line2 && <p>{order.shippingAddress.line2}</p>}
              <p>{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.postalCode}</p>
              <p>{order.shippingAddress.country}</p>
            </div>
          </div>
          <div>
            <h3 className="font-bold text-gray-700 mb-2 uppercase text-sm">Contact:</h3>
            <div className="text-gray-800">
              <p>{order.customerEmail}</p>
              {order.customerPhone && <p>{order.customerPhone}</p>}
            </div>
            <div className="mt-4">
              <h3 className="font-bold text-gray-700 mb-2 uppercase text-sm">Order Status:</h3>
              <p className={`font-semibold ${order.status === 'shipped' ? 'text-green-600' : 'text-amber-600'}`}>
                {order.status === 'shipped' ? 'Shipped' : 'Processing'}
              </p>
            </div>
          </div>
        </div>

        <table className="w-full mb-8">
          <thead>
            <tr className="bg-gray-100">
              <th className="text-left py-3 px-4 font-semibold text-gray-700">Item</th>
              <th className="text-center py-3 px-4 font-semibold text-gray-700">Qty</th>
              <th className="text-right py-3 px-4 font-semibold text-gray-700">Price</th>
              <th className="text-right py-3 px-4 font-semibold text-gray-700">Total</th>
            </tr>
          </thead>
          <tbody>
            {order.items.map((item, index) => (
              <tr key={index} className="border-b border-gray-200">
                <td className="py-3 px-4">
                  <p className="font-medium text-gray-800">{item.title}</p>
                  {(item.selectedSize || item.selectedColor) && (
                    <p className="text-sm text-gray-500">
                      {item.selectedSize && `Size: ${item.selectedSize}`}
                      {item.selectedSize && item.selectedColor && ' | '}
                      {item.selectedColor && `Color: ${item.selectedColor}`}
                    </p>
                  )}
                </td>
                <td className="py-3 px-4 text-center text-gray-800">{item.quantity}</td>
                <td className="py-3 px-4 text-right text-gray-800">${item.price.toFixed(2)}</td>
                <td className="py-3 px-4 text-right font-medium text-gray-800">
                  ${(item.price * item.quantity).toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="flex justify-end">
          <div className="w-64">
            <div className="flex justify-between py-2 border-b border-gray-200">
              <span className="text-gray-600">Subtotal:</span>
              <span className="font-medium">${parseFloat(order.subtotal).toFixed(2)}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-200">
              <span className="text-gray-600">Shipping:</span>
              <span className="font-medium">
                {parseFloat(order.shipping) === 0 ? 'Free' : `$${parseFloat(order.shipping).toFixed(2)}`}
              </span>
            </div>
            <div className="flex justify-between py-3 text-lg">
              <span className="font-bold">Total (AUD):</span>
              <span className="font-bold">${parseFloat(order.total).toFixed(2)}</span>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-gray-300 text-center text-sm text-gray-500">
          <p>Thank you for shopping with Kaur Kollection!</p>
          <p className="mt-1">For any questions, please contact us at 0430 056 254</p>
        </div>
      </div>
    </div>
  );
});

Invoice.displayName = 'Invoice';

export default Invoice;
