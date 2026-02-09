import { Icon } from '@iconify/react';

type ManagementProps = {
  selected: string;
  setSelected: (value: string) => void;
  setMenuOpen: (value: boolean) => void;
};

export const Management = ({selected, setSelected, setMenuOpen}: ManagementProps) => {
  const roles = { "User Management": "ph:users-three-fill", "Commission & Payouts": "zondicons:portfolio", "Dispute Center": "heroicons-solid:exclaimation-circle", "Analytics": "lucide:chart-line" };

  return (
    <div className="cursor-pointer flex flex-col  p-2 justify-start items-start rounded-md gap-4">
      {Object.entries(roles).map(([id, icon]) => {
        return (
          <div onClick={() => {setSelected(id); setMenuOpen(false)}} className='flex gap-2 text-bold items-center'>
            {selected === id ?
              <Icon icon={icon} color='#F7660C' className="w-6 h-6 " /> :
              <Icon icon={icon} color='#6B7280' className="w-6 h-6 " />
            }
            <div
              className={`px-4 py-2 rounded-lg ${
                selected === id ? "text-black" : "text-bodyText"
              }`}
              key={id}
            >
              {id}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export const VendorManagement = ({selected, setSelected, setMenuOpen}: ManagementProps) => {
  const roles = { "Earnings": "dashicons:portfolio", "Analytics": "lucide:chart-line" };

  return (
    <div className="cursor-pointer flex flex-col  p-2 justify-start items-start rounded-md gap-4">
      {Object.entries(roles).map(([id, icon]) => {
        return (
          <div onClick={() => {setSelected(id); setMenuOpen(false)}} className='flex gap-2 text-bold items-center'>
            {selected === id ?
              <Icon icon={icon} color='#F7660C' className="w-6 h-6 " /> :
              <Icon icon={icon} color='#6B7280' className="w-6 h-6 " />
            }
            <div
              className={`px-4 py-2 rounded-lg ${
                selected === id ? "text-black" : "text-bodyText"
              }`}
              key={id}
            >
              {id}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export const RiderManagement = ({selected, setSelected}: ManagementProps) => {
  const roles = { "Earnings": "dashicons:portfolio", "Support": "streamline:customer-support-1-remix" };

  return (
    <div className="cursor-pointer flex flex-col  p-2 justify-start items-start rounded-md gap-4">
      {Object.entries(roles).map(([id, icon]) => {
        return (
          <div onClick={() => setSelected(id)} className='flex gap-2 text-bold items-center'>
            {selected === id ?
              <Icon icon={icon} color='#F7660C' className="w-6 h-6 " /> :
              <Icon icon={icon} color='#6B7280' className="w-6 h-6 " />
            }
            <div
              className={`px-4 py-2 rounded-lg ${
                selected === id ? "text-black" : "text-bodyText"
              }`}
              key={id}
            >
              {id}
            </div>
          </div>
        );
      })}
    </div>
  );
}

