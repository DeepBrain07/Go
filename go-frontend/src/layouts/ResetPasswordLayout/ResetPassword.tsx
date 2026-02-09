import { logo } from '../../assets/images';
import AuthLayout from '../AuthLayout/AuthLayout';
import ResetPasswordForm from './ResetPasswordForm';
import MoreHelp from '../../components/MoreHelp';

function ResetPassword() {
   return (
    <AuthLayout>
        <div className='flex flex-col gap-2 mb-6 justify-center items-center text-center'>
          <img src={logo} className='size-20' alt='logo'/>
          <h1>Reset Password</h1>
          <p>Don't worry, we'll help you get back into your account</p>
        </div>
        {/* Reset Password Form */}
        <ResetPasswordForm/>
        {/* More Options */}
        <MoreHelp/>
    </AuthLayout>
  );
}

export default ResetPassword;
