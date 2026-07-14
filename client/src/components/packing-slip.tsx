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

interface PackingSlipProps {
  order: Order;
}

const PackingSlip = forwardRef<HTMLDivElement, PackingSlipProps>(({ order }, ref) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-AU', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  const orderNumber = `ORD-${order.id.slice(0, 8).toUpperCase()}`;

  return (
    <div ref={ref} className="bg-white p-8 max-w-[800px] mx-auto font-sans" style={{ fontFamily: 'Arial, sans-serif' }}>
      <style>{`
        @media print {
          body * { visibility: hidden; }
          #packing-slip-print, #packing-slip-print * { visibility: visible; }
          #packing-slip-print { position: absolute; left: 0; top: 0; width: 100%; }
          @page { margin: 20mm; }
        }
      `}</style>
      
      <div id="packing-slip-print">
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
            <h2 className="text-2xl font-bold text-gray-800">PACKING SLIP</h2>
            <p className="text-lg font-mono mt-2">{orderNumber}</p>
            <p className="text-sm text-gray-500 mt-2">Date: {formatDate(order.createdAt)}</p>
          </div>
        </div>

        <div className="mb-8 bg-gray-50 p-6 rounded-lg">
          <h3 className="font-bold text-gray-700 mb-3 uppercase text-sm">Ship To:</h3>
          <div className="text-gray-800 text-lg">
            <p className="font-bold text-xl">{order.customerName}</p>
            <p className="mt-2">{order.shippingAddress.line1}</p>
            {order.shippingAddress.line2 && <p>{order.shippingAddress.line2}</p>}
            <p className="font-semibold mt-1">
              {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.postalCode}
            </p>
            <p>{order.shippingAddress.country}</p>
            {order.customerPhone && (
              <p className="mt-2 text-gray-600">Phone: {order.customerPhone}</p>
            )}
          </div>
        </div>

        <table className="w-full mb-8">
          <thead>
            <tr className="bg-gray-800 text-white">
              <th className="text-left py-3 px-4 font-semibold">Item Description</th>
              <th className="text-center py-3 px-4 font-semibold w-24">Size</th>
              <th className="text-center py-3 px-4 font-semibold w-24">Color</th>
              <th className="text-center py-3 px-4 font-semibold w-20">Qty</th>
              <th className="text-center py-3 px-4 font-semibold w-20">Packed</th>
            </tr>
          </thead>
          <tbody>
            {order.items.map((item, index) => (
              <tr key={index} className="border-b border-gray-200">
                <td className="py-4 px-4">
                  <p className="font-medium text-gray-800 text-lg">{item.title}</p>
                </td>
                <td className="py-4 px-4 text-center text-gray-700">
                  {item.selectedSize || '-'}
                </td>
                <td className="py-4 px-4 text-center text-gray-700">
                  {item.selectedColor || '-'}
                </td>
                <td className="py-4 px-4 text-center font-bold text-xl">{item.quantity}</td>
                <td className="py-4 px-4 text-center">
                  <div className="w-8 h-8 border-2 border-gray-400 mx-auto rounded"></div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="flex justify-between items-start border-t-2 border-gray-300 pt-6">
          <div className="text-sm text-gray-500">
            <p className="font-semibold text-gray-700 mb-2">Total Items: {order.items.reduce((sum, item) => sum + item.quantity, 0)}</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-500">Packed by: _______________</p>
            <p className="text-sm text-gray-500 mt-2">Date: _______________</p>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-gray-300 text-center text-sm text-gray-500">
          <p className="font-semibold text-gray-700">Thank you for shopping with Kaur Kollection!</p>
          <p className="mt-1">Questions? Call us at 0430 056 254</p>
        </div>
      </div>
    </div>
  );
});

PackingSlip.displayName = 'PackingSlip';

export default PackingSlip;
