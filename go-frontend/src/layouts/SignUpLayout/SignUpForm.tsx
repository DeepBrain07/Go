import { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { Icon } from "@iconify/react";
import { useNavigate } from "react-router-dom";
import Popup from "../../components/Popup";

const SignUpForm = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [isPopupOpen2, setIsPopupOpen2] = useState(false);

  const validationSchema = Yup.object({
    firstName: Yup.string().required("First name is required"),
    lastName: Yup.string().required("Last name is required"),
    email: Yup.string().email("Invalid email format").required("Email is required"),
    phone: Yup.string()
      .matches(/^\d{10}$/, "Phone number must be exactly 10 digits")
      .required("Phone number is required"),
    password: Yup.string()
      .min(6, "Password must be at least 6 characters")
      .required("Password is required"),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref("password"), ""], "Passwords must match")
      .required("Confirm Password is required"),
  });

  return (
    <div className="shadow-md w-full bg-white rounded-2xl p-6">
      <Popup isOpen={isPopupOpen} onClose={() => setIsPopupOpen(false)}>
        <div className="flex flex-col gap-4 items-center text-sm text-gray-700">
          <h1 className="text-lg font-bold text-center">Terms and Conditions</h1>
          <p>
            Welcome to KiaChow! By using our platform, you agree to the following
            terms. Please read them carefully.
          </p>
          <p>
            <b>1. Service:</b> KiaChow connects customers, restaurants, and riders.
            We facilitate orders but do not cook food or deliver directly.
          </p>
          <p>
            <b>2. Orders & Payments:</b> Orders cannot be canceled once a restaurant
            starts preparing. Payments must be completed before delivery.
          </p>
          <p>
            <b>3. Delivery:</b> Times are estimates. You must provide the correct
            address and be available to receive your order.
          </p>
          <p>
            <b>4. Responsibility:</b> Restaurants ensure food quality. Riders handle
            delivery. KiaChow is not liable for delays or quality issues.
          </p>
          <p>
            <b>5. Refunds:</b> Refunds apply only for incorrect or undelivered orders
            and must be reported within 24 hours.
          </p>
          <p>
            <b>6. Prohibited:</b> Do not misuse the platform, give false info, or
            harass restaurants, riders, or staff.
          </p>
          <p>
            <b>7. Updates:</b> Terms may change, and continued use means acceptance of
            updates.
          </p>
          <p className="text-center text-xs text-gray-500 mt-2">
            Contact: support@kiachow.com | +234 816 082 8610
          </p>
        </div>
      </Popup>

      <Popup isOpen={isPopupOpen2} onClose={() => setIsPopupOpen2(false)}>
        <div className="flex flex-col gap-4 items-center">
          <h1 className="text-lg font-bold text-center">Privacy Policy</h1>
          <p className="text-sm text-gray-700 leading-relaxed">
            At KiaChow, your privacy is important to us. We are committed to protecting 
            your personal information and ensuring that your data is handled responsibly. 
            By using our platform, you agree to the practices described in this policy. 
          </p>
          <p className="text-sm text-gray-700 leading-relaxed">
            We may collect personal details such as your name, email, phone number, and 
            delivery address to provide you with the best experience. This information is 
            used solely for order processing, service improvement, and secure communication. 
            We never sell your data to third parties.
          </p>
          <p className="text-sm text-gray-700 leading-relaxed">
            KiaChow uses cookies and similar technologies to enhance performance and 
            personalize your experience. You can manage or disable cookies in your 
            browser settings.
          </p>
          <p className="text-sm text-gray-700 leading-relaxed">
            We take strong security measures to protect your data. However, by using 
            KiaChow, you acknowledge that no system is 100% secure. 
          </p>
          <p className="text-sm text-gray-700 leading-relaxed">
            This policy may be updated from time to time. We encourage you to review 
            it periodically. Continued use of KiaChow means you accept any changes.
          </p>
        </div>
      </Popup>


      <Formik
        initialValues={{
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          password: "",
          confirmPassword: "",
          remember: false,
        }}
        validationSchema={validationSchema}
        onSubmit={(values) => {
          console.log("Form data", { ...values, phone: `+234${values.phone}` });
          navigate("/login");
        }}
      >
        {({ setFieldValue, values }) => (
          <Form className="space-y-5">
            {/* First Name */}
            <div>
              <label className="text-xs sm:text-sm font-medium">First Name</label>
              <Field
                type="text"
                name="firstName"
                className="text-xs sm:text-sm w-full border-2 border-bgColor rounded-lg px-3 py-1 focus:ring-2 focus:ring-orange-400 outline-none"
              />
              <ErrorMessage name="firstName" component="div" className="text-red-500 text-xs mt-1" />
            </div>

            {/* Last Name */}
            <div>
              <label className="text-xs sm:text-sm font-medium">Last Name</label>
              <Field
                type="text"
                name="lastName"
                className="text-xs sm:text-sm w-full border-2 border-bgColor rounded-lg px-3 py-1 focus:ring-2 focus:ring-orange-400 outline-none"
              />
              <ErrorMessage name="lastName" component="div" className="text-red-500 text-xs mt-1" />
            </div>

            {/* Email */}
            <div>
              <label className="text-xs sm:text-sm font-medium">Email Address</label>
              <div className="relative">
                <Icon
                  icon="mdi:email-outline"
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <Field
                  type="email"
                  name="email"
                  className="text-xs sm:text-sm w-full border-2 border-bgColor rounded-lg pl-10 pr-3 py-1 focus:ring-2 focus:ring-orange-400 outline-none"
                />
              </div>
              <ErrorMessage name="email" component="div" className="text-red-500 text-xs mt-1" />
            </div>

            {/* Phone */}
            <div>
              <label className="text-xs sm:text-sm font-medium">Phone Number</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs sm:text-sm text-gray-400">
                  +234
                </span>
                <Field
                  type="tel"
                  name="phone"
                  maxLength={10} // Restrict input to 10 digits
                  onChange={(e:any) => {
                    const value = e.target.value.replace(/\D/g, ""); // Remove non-digits
                    if (value.length <= 10) {
                      setFieldValue("phone", value);
                    }
                  }}
                  value={values.phone}
                  className="text-xs sm:text-sm w-full border-2 border-bgColor rounded-lg pl-12 pr-3 py-1 focus:ring-2 focus:ring-orange-400 outline-none"
                />
              </div>
              <ErrorMessage name="phone" component="div" className="text-red-500 text-xs mt-1" />
            </div>

            {/* Password */}
            <div>
              <label className="text-xs sm:text-sm font-medium">Password</label>
              <div className="relative">
                <Icon
                  icon="mdi:lock-outline"
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <Field
                  type={showPassword ? "text" : "password"}
                  name="password"
                  className="text-xs sm:text-sm w-full border-2 border-bgColor rounded-lg pl-10 pr-10 py-1 focus:ring-2 focus:ring-orange-400 outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                >
                  <Icon icon={showPassword ? "mdi:eye-off-outline" : "mdi:eye-outline"} />
                </button>
              </div>
              <ErrorMessage name="password" component="div" className="text-red-500 text-xs mt-1" />
            </div>

            {/* Confirm Password */}
            <div>
              <label className="text-xs sm:text-sm font-medium">Confirm Password</label>
              <div className="relative">
                <Icon
                  icon="mdi:lock-check-outline"
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <Field
                  type={showPassword ? "text" : "password"}
                  name="confirmPassword"
                  className="text-xs sm:text-sm w-full border-2 border-bgColor rounded-lg pl-10 pr-10 py-1 focus:ring-2 focus:ring-orange-400 outline-none"
                />
              </div>
              <ErrorMessage
                name="confirmPassword"
                component="div"
                className="text-red-500 text-xs mt-1"
              />
            </div>

            {/* Remember me & Terms */}
            <div className="text-xs sm:text-sm flex items-center  gap-4 flex-wrap">
              <label className="flex items-center gap-2 text-bodyText">
                <Field type="checkbox" name="remember" className="w-4 h-4" />
              </label>
              <p>
                I agree to the <span className="text-primary cursor-pointer" onClick={() => setIsPopupOpen(true)}>Terms of Service</span> and{" "}
                <span className="text-primary cursor-pointer" onClick={() => setIsPopupOpen2(true)}>Privacy Policy</span>
              </p>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="text-xs sm:text-sm w-full bg-primary text-white py-2 rounded-lg font-semibold hover:opacity-90 transition"
            >
              Sign Up
            </button>
          </Form>
        )}
      </Formik>
      <div className="text-xs text-bodyText sm:text-sm pt-4 flex text-center justify-center">
        <p>
          Already have an account?{" "}
          <a href="/login" className="cursor-pointer text-primary">
            Sign in here
          </a>
        </p>
      </div>
    </div>
  );
};

export default SignUpForm;