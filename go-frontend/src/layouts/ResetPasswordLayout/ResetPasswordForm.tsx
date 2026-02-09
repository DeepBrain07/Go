import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { Icon } from "@iconify/react";

const ResetPasswordForm = () => {
  
  const validationSchema = Yup.object({
    email: Yup.string()
      .email("Invalid email format")
      .required("Email is required"),
    password: Yup.string()
      .min(6, "Password must be at least 6 characters")
      .required("Password is required"),
  });

  return (
    <div className="shadow-md w-full bg-white rounded-2xl p-6">
      <div className="flex flex-col text-center justify-center items-center gap-2 pb-4">
        <div className="p-4 bg-[#DBEAFE] rounded-[50%]">
          <Icon icon="material-symbols:mail" color='#3B82F6'  width={30} />
        </div>
        <p className="font-extrabold text-lg ">Enter Your Email</p>
        <p>We'll send you a password reset link</p>
      </div>
      <Formik
        initialValues={{ email: "", password: "", remember: false }}
        validationSchema={validationSchema}
        onSubmit={(values) => {
          console.log("Form data", values);
        }}
      >
        {() => (
          <Form className="space-y-5">
            {/* Email */}
            <div>
              <label className="text-xs font-semibold sm:text-sm ">
                Email Address
              </label>
              <div className="relative">
                <Icon
                  icon="mdi:email-outline"
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <Field
                  type="email"
                  name="email"
                  placeholder=""
                  className="text-xs sm:text-sm w-full border-2 border-bgColor rounded-lg pl-10 pr-3 py-1 focus:ring-2 focus:ring-orange-400 outline-none"
                />
              </div>
              <ErrorMessage
                name="email"
                component="div"
                className="text-red-500 text-xs mt-1"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="text-xs sm:text-sm w-full bg-primary text-white py-2 rounded-lg font-semibold hover:opacity-90 transition"
            >
              Send Reset Link
            </button>
          </Form>
        )}
      </Formik>

      <div className="text-xs text-bodyText sm:text-sm pt-4 flex text-center justify-center">
        <p>
          Remember your password?{" "}
          <a href="/login" className="cursor-pointer text-primary">
            Sign in here
          </a>
        </p>
      </div>
    </div>
  );
};

export default ResetPasswordForm;
