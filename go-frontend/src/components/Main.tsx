import { Icon } from '@iconify/react';

type MainProps = {
  selected: string;
  setSelected: (value: string) => void;
  setMenuOpen: (value: boolean) => void;
};

function Main({selected, setSelected, setMenuOpen}: MainProps) {
  // const [selected, setSelected] = useState("Dashboard");
  const roles = { "Dashboard": "flowbite:chart-pie-solid", "Inventory": "material-symbols:inventory-rounded", "Onboarding": "ri:user-add-fill", "Reports": "material-symbols:report-outline-rounded" };

  return (
    <div className="cursor-pointer flex flex-col  p-2 justify-start items-start rounded-md gap-4">
      {Object.entries(roles).map(([id, icon]) => {
        return (
          <div onClick={() => {setSelected(id); setMenuOpen(false)}} className='flex gap-2 text-bold items-center'>
            {selected === id ?
              <Icon icon={icon} color='#004D40' className="w-6 h-6 " /> :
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

export function VendorMain({selected, setSelected, setMenuOpen}: MainProps) {
  // const [selected, setSelected] = useState("Dashboard");
  const roles = { "Dashboard": "flowbite:chart-pie-solid", "Orders": "solar:suitcase-bold", "Menu Management": "vaadin:cutlery", "Reviews": "material-symbols:star-rounded"};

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

export function RiderMain({selected, setSelected}: MainProps) {
  // const [selected, setSelected] = useState("Dashboard");
  const roles = { "Dashboard": "flowbite:chart-pie-solid", "Deliveries": "fa7-solid:motorcycle", "Route Map": "mdi:locations", "Ratings": "material-symbols:star-rounded"};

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

export default Main;
