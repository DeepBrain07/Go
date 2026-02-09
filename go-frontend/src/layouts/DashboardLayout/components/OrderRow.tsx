// VendorRow.tsx
import { Icon } from "@iconify/react/dist/iconify.js";

interface OrderRowProps {
  order: string;
  details: string;
  time: string;
  iconColor: string;
  icon: string;
}

export const OrderRow = ({
  order,
  details,
  icon,
  time,
  iconColor,
}: OrderRowProps) => {

  return (
    <tr className="border-b flex justify-between border-b-bgColor hover:bg-bgColor">
      {/* Order */}
      <td className="flex items-center gap-3 px-4 py-3">
        <div
          className="h-10 w-10 rounded-full flex items-center justify-center text-white"
          style={{ backgroundColor: `${iconColor}40` }}
        >
          <Icon icon={icon} color={iconColor} width={20} />
        </div>
        <div>
          <p className="font-bold text-gray-900">{order}</p>
          <p className="text-sm text-gray-500">{details}</p>
        </div>
      </td>

      {/* time */}
      <td className="px-4 py-3 text-bodyText"><p>{time}</p></td>
    </tr>
  );
};
