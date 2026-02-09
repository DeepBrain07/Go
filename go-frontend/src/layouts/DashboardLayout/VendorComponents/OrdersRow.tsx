// VendorRow.tsx
import { Icon } from "@iconify/react/dist/iconify.js";

interface OrderRowProps {
  orderID: string;
  amount: string;
  estDeliveryTime: string;
  status: "Active" | "Pending" | "Inactive";
  customerName: string;
  rating: string;
}

export const OrdersRow = ({
  orderID,
  amount,
  estDeliveryTime,
  status,
  customerName,
  rating,
}: OrderRowProps) => {
  const statusColors: Record<typeof status, string> = {
    Active: "bg-green-100 text-green-600",
    Pending: "bg-yellow-100 text-yellow-600",
    Inactive: "bg-red-100 text-red-600",
  };

  return (
    <tr className="border-b border-b-bgColor  hover:bg-bgColor">
      {/* Order ID */}
      <td className="px-4 py-3 whitespace-nowrap text-primary">{orderID}</td>
      
      {/* Status */}
      <td className="px-4 py-3">
        <span
          className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[status]}`}
        >
          {status}
        </span>
      </td>

      {/* Customer Name */}
      <td className="px-4 py-3">{customerName}</td>

      {/* Amount */}
      <td className="px-4 py-3 font-medium text-gray-900">{amount}</td>

      {/* Est. Delivery Time */}
      <td className="px-4 py-3">{estDeliveryTime}</td>

      {/* Rating */}
      <td className="px-4 py-3  flex flex-nowrap gap-1 relative ">
        <Icon icon="mdi:star" className="inline-block size-4 text-yellow-500" />
        {rating} <span className="text-bodyText">(34)</span>
      </td>   

      {/* Actions */}
      <td className="px-4 py-3 ">
        <Icon icon="ic:round-more-vert" width={20} className="cursor-pointer text-gray-600"/>
      </td>
    </tr>
  );
};
