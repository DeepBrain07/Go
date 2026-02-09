import { Icon } from '@iconify/react';
import { useState } from 'react';

type SignInFormProps = {
  setRole: (role: string) => void;
};

function RoleComponent({setRole}:SignInFormProps) {
  const [selected, setSelected] = useState<string>("provider")
   return (
    <div className=" cursor-pointer shadow-md flex flex-col items-center p-4 rounded-xl justify-center gap-4   bg-white">
      <p className='font-semibold text-xs sm:text-sm text-center'>Select Your Role</p>
      <div className='flex  w-full justify-center p-1 gap-2 overflow-x-scroll overflow-y-hidden'>
        <div className='shrink-0 w-[100px]' onClick={()=>{setSelected('provider'); setRole('provider')}}><Card title='Provider' selected={selected==="provider"} logo='mdi:crown' color='#3B82F6' bgColor='#DBEAFE'/></div>
        <div className='shrink-0 w-[100px]' onClick={()=>{setSelected('user'); setRole('user')}}><Card title='User' selected={selected==="user"} logo='si:user-fill' color='#0ad214' bgColor='#DBEAFE'/></div>
      </div>
    </div>
  );
}

type CardProps = {
  title?: string;
  logo: string;
  bgColor: string;
  color?: string;
  selected?: boolean;
};

export const Card: React.FC<CardProps> = ({ title, logo, color, selected, bgColor }) => {
  return (
    <div className={`hover:bg-[#F4845F1A] rounded-lg border-2 ${selected ? 'border-primary bg-[#F4845F1A]' : 'border-bgColor'} p-2 px-4 flex flex-col gap-1 justify-center items-center`}>
      <div className={`bg-[${bgColor}] p-1 rounded-[50%]`}>
        <Icon icon={logo} color={color} width={16} />
      </div>
      <p className='font-medium text-xs'>{title}</p>
    </div>
  );
};

export default RoleComponent;