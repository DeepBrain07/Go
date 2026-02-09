import { Icon } from "@iconify/react/dist/iconify.js";

export const PopularItems = () => {

    return (
    <div className="flex w-full flex-col">
        <div className="flex w-full gap-4 justify-between items-center">
            <p className="font-bold">Popular Items</p>
            <p className="font-bold text-primary cursor-pointer">View Menu</p>
        </div>
        {/* Recent Payouts */}
        <div className="flex flex-col gap-1 py-4">
            <RecentCard
                vendor="Butter Chicken"
                timesOrdered="58"
                amount="16.20"
            />
            <RecentCard
                vendor="Vegetable Biryani"
                timesOrdered="52"
                amount="12.30"
            />
            <RecentCard
                vendor="Garlic Naan"
                timesOrdered="48"
                amount="20.20"
            />
            <RecentCard
                vendor="Paneer Tikka Masala"
                timesOrdered="44"
                amount="10.50"
            />
        </div>
    </div>
  );
}


interface RecentCardProps {
  vendor: string;
  timesOrdered: string;
  amount: string;
}

const RecentCard: React.FC<RecentCardProps> = ({ vendor, timesOrdered, amount }) => {
  
  let color = "#F7660C";
  
  return (
    <div className="w-full rounded-md flex p-4 gap-4 justify-between items-center">
      <div className="flex gap-3 items-center">
        <Icon
          icon="fa7-solid:cutlery"
          width={32}
          style={{ color, background: `${color}30` }}
          className="p-2 rounded-md"
        />
        <div className="flex flex-col text-black">
          <p className="font-bold text-sm sm:text-lg">{vendor}</p>
          <p className="text-bodyText text-xs sm:text-sm">Ordered {timesOrdered} this week</p>
        </div>
      </div>
      <p className="font-bold text-sm sm:text-lg" >
        ${amount}
      </p>
    </div>
  );
};