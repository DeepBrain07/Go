import { OrdersRow } from "./OrdersRow";

export default function OrdersTable() {
  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200">
      <table className="min-w-full bg-white text-sm">
        <thead className="bg-gray-50 text-gray-600 font-medium">
          <tr>
            <th className="px-4 py-3 text-left whitespace-nowrap">Order ID</th>
            <th className="px-4 py-3 text-left">Status</th>
            <th className="px-4 py-3 text-left">Customer Name</th>
            <th className="px-4 py-3 text-left">Amount</th>
            <th className="px-4 py-3 text-left">Est. Delivery Time</th>
            <th className="px-4 py-3 text-left">Rating</th>
            <th className="px-4 py-3 text-left">Actions</th>
          </tr>
        </thead>
        <tbody>
          <OrdersRow
            orderID="ORD-1001"
            customerName="John Doe"
            amount="₦12,000"
            estDeliveryTime="30 mins"
            status="Pending"
            rating="4.5"
          />
          <OrdersRow
            orderID="ORD-1001"
            customerName="John Doe"
            amount="₦12,000"
            estDeliveryTime="30 mins"
            status="Active"
            rating="4.5"
          />
          <OrdersRow
            orderID="ORD-1001"
            customerName="John Doe"
            amount="₦12,000"
            estDeliveryTime="30 mins"
            status="Pending"
            rating="4.5"
          />
          <OrdersRow
            orderID="ORD-1001"
            customerName="John Doe"
            amount="₦12,000"
            estDeliveryTime="30 mins"
            status="Inactive"
            rating="4.5"
          />
        </tbody>
      </table>
    </div>
  );
}
