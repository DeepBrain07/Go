import { Icon } from '@iconify/react';

function QuickAccess() {
   return (
    <div className=" shadow-md flex flex-col items-center p-4 rounded-xl justify-center gap-4   bg-white">
      <div className='flex w-full gap-2 justify-center items-center'>
        <p className='text-xs sm:text-sm text-black font-bold text-center'>Quick Access</p>
      </div>
      
      <div className='cursor-pointer flex flex-wrap justify-center items-center gap-4'>
        <div className='bg-[#EFF6FF] border-1 border-bgColor rounded-lg flex justify-center gap-2 p-1 px-4 items-center'>
          <Icon icon="streamline-sharp:pie-chart-solid" color="#3B82F6" width={20} />
          <p className=' text-xs font-bold text-[#3B82F6]'>Demo Dashboard</p>
        </div>
        <div className='bg-[#F0FDF4] border-1 border-bgColor rounded-lg flex justify-center gap-2 p-1 px-4 items-center'>
          <Icon icon="ix:support" color='#22C55E' width={20} />
          <p className=' text-xs text-[#22C55E]'>Support</p>
        </div>
      </div>
    </div>
  );
}


export default QuickAccess;
