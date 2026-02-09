// VendorRow.tsx
import { Icon } from "@iconify/react/dist/iconify.js";

interface VendorRowProps {
  name: string;
  zone: string;
  status: "Active" | "Pending" | "Inactive";
  image: string;
  deliveries: string;
  earnings: string;
  rating: string;
  lastActive: string;
}

export const RidersRow = ({
  name,
  zone,
  status,
  image,
  deliveries,
  earnings: revenue,
  rating,
  lastActive,
}: VendorRowProps) => {
  const statusColors: Record<typeof status, string> = {
    Active: "bg-green-100 text-green-600",
    Pending: "bg-yellow-100 text-yellow-600",
    Inactive: "bg-red-100 text-red-600",
  };

  return (
    <tr className="border-b border-b-bgColor  hover:bg-bgColor">
      {/* Restaurant */}
      <td className="flex items-center gap-3 px-4 py-3">
        <div
          className=" rounded-full flex items-center justify-center text-white"
        >
          <img src={image} alt="restaurant" className="shrink-0 size-10 rounded-lg object-cover" /> 
        </div>
        <div>
          <p className="font-medium text-gray-900">{name}</p>
        </div>
      </td>

      {/* Status */}
      <td className="px-4 py-3">
        <span
          className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[status]}`}
        >
          {status}
        </span>
      </td>

      {/* Zone */}
      <td className="px-4 py-3">
          {zone}
      </td>

      {/* Deliveries */}
      <td className="px-4 py-3">
          {deliveries}
      </td>

      {/* Rating */}
      <td className="px-4 py-3  flex flex-nowrap gap-1 relative top-[-15px]">
        <Icon icon="mdi:star" className="inline-block size-4 text-yellow-500" />
        {rating} <span className="text-bodyText">(34)</span>
      </td>

      {/* Earnings */}
      <td className="px-4 py-3 font-medium text-gray-900">{revenue}</td>

      {/* Last Active */}
      <td className="px-4 py-3">{lastActive}</td>

      {/* Actions */}
      <td className="px-4 py-3">
        <Icon icon="ic:round-more-vert" width={20} className="cursor-pointer text-gray-600"/>
      </td>
    </tr>
  );
};
