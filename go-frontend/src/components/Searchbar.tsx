import { Icon } from "@iconify/react";

export default function SearchBar() {
  return (
    <div className="flex items-center bg-gray-100 rounded-md px-3  h-10 w-[95%]">
      <Icon icon="mdi:magnify" className="w-8 h-8 text-gray-400" />
      <input
        type="text"
        placeholder="Search..."
        className="bg-transparent outline-none ml-2 text-gray-600 placeholder:text-gray-400 w-full"
      />
    </div>
  );
}
