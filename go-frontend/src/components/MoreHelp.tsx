import { Icon } from '@iconify/react';

function MoreHelp() {
   return (
    <div className=" shadow-md flex flex-col items-center p-4 rounded-xl justify-center gap-4   bg-white">
      <div className='flex w-full gap-2 justify-center items-center'>
        <div className='border-1 w-[20%] border-bgColor'/>
        <p className='text-xs sm:text-sm text-bodyText text-center'>Need more help?</p>
        <div className='border-1 w-[20%] border-bgColor'/>
      </div>
      
      <div className='cursor-pointer flex sm:flex-col justify-center items-center gap-4'>
        <div className='hover:bg-[#F4845F1A] border-1 border-bgColor rounded-lg flex justify-center gap-2 p-1 px-4 items-center'>
          <Icon icon="streamline:customer-support-1-solid" color='#F7660C' width={20} />
          <p className='hidden sm:block text-xs sm:text-sm'>Contact Support</p>
        </div>
        <div className='hover:bg-[#F4845F1A] border-1 border-bgColor rounded-lg flex justify-center gap-2 p-1 px-4 items-center'>
          <Icon icon="mingcute:question-fill" color='#F7660C' width={20} />
          <p className='hidden sm:block text-xs sm:text-sm'>View Help Center</p>
        </div>
      </div>
    </div>
  );
}


export default MoreHelp;
