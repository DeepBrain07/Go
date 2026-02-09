import { Icon } from "@iconify/react";

type ButtonProps = {
    title: string;
    className?: string;
    secondary?: boolean;
    icon?: string
};
export const Button = ({title, className, icon, secondary}:ButtonProps) => {
   return (
    <div className={`cursor-pointer ${secondary ? 'text-black bg-white' : 'text-white bg-primary'}   rounded-md flex justify-center items-center gap-2 font-bold text-xs sm:text-sm ${className} p-2`}>
      {icon && <Icon icon={icon} width={20} className=" cursor-pointer"/>}
      <p className="text-xs  hidden sm:text-sm sm:block">{title}</p>
    </div>
  );
}
