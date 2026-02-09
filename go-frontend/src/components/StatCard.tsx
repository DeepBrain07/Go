import { Icon } from "@iconify/react";

type StatCardProps = {
    title: string;
    color: string;
    icon: string;
    quantity: string;
    percentage?: number;
    decrease?: boolean;
    comment: string;
};
export const StatCard = ({title, color, icon, quantity, percentage, decrease, comment}:StatCardProps) => {
   return (
    <div className={`cursor-pointer shadow-md  flex-col  min-w-[40vw] sm:min-w-[270px] bg-white w-fit text-bodyText rounded-md p-4`}>
        <div className="flex flex-col gap-[20px]">
            <div className="font-bold flex justify-between items-center gap-4">
                <p>{title}</p>
                <Icon icon={icon} width={32} style={{color: color, background: `${color}30`}} className={`p-1 rounded-[50%] `}/>
            </div>
            <div className="flex justify-start gap-1 items-baseline">
                <h1 className="text-black">{quantity}</h1>
                {percentage &&<div className="flex justify-center items-center">
                    {!decrease ? 
                        <Icon icon="material-symbols:arrow-upward" width={16} className="inline text-green-600"/> :
                        <Icon icon="material-symbols:arrow-downward" width={16} className="inline text-red-600"/>
                    }
                    <p className={`${decrease ? 'text-red-600' : 'text-green-600'} font-bold text-xs`}>{percentage}%</p>
                </div>}
            </div>
        </div>
        <p className="text-xs">{comment}</p>
    </div>
  );
}
