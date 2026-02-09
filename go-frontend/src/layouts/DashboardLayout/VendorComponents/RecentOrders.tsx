import { Icon } from "@iconify/react/dist/iconify.js";
import OrdersTable from "./OrdersTable";

export const RecentOrders = () => {

    return (
    <div className="flex w-full gap-4 flex-col">
        <div className="flex w-full gap-4 justify-between items-center flex-wrap">
            <p className="font-bold">Recent Orders</p>
            <div className="flex gap-2 text-bodyText  justify-start flex-wrap items-center">
                <p className="cursor-pointer text-sm ">Showing 1-10 of 248</p>
                <div className="flex gap-1 justify-center items-center">
                    <div className="rounded-md border-1 border-bgColor cursor-pointer p-1"><Icon icon="ic:baseline-less-than" width={20}/> </div>
                    <div className="rounded-md border-1 border-bgColor cursor-pointer bg-primary text-white px-2">1 </div>
                    <div className="rounded-md border-1 border-bgColor cursor-pointer px-2">2</div>
                    <div className="rounded-md border-1 border-bgColor cursor-pointer px-2">3</div>
                    <div className="rounded-md border-1 border-bgColor cursor-pointer p-1"><Icon icon="ic:baseline-greater-than" width={20}/> </div>
                </div>
            </div>
        </div>
        {/* Table */}
        <div>
            <OrdersTable/>
        </div>
    </div>
  );
}
