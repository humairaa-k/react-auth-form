import { yupResolver } from "@hookform/resolvers/yup";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { registerSchema } from "../validations/registerSchema"

export default function RegisterForm({ onSwitchToLogin }) {

    const [showPassword, setShowPassword] = useState(false);
    const [success, setSuccess] = useState("");

    const {register, handleSubmit, reset, formState: {errors, isValid, isSubmitting }} = useForm({
      resolver: yupResolver(registerSchema),
      mode: "onChange",
     });


      function onSubmit(data) {
      
       console.log("REGISTER SUBMIT:", {
         fullName: data.fullName,
         email: data.email,
         password: data.password,
      });

    setSuccess("✅ Registration Successful!");
    reset();
  }

 
    return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4">

      <div className="w-full max-w-md bg-white/90 backdrop-blur-md shadow-2xl rounded-3xl p-8">

        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Create Account</h1>
          <p className="text-gray-500 text-sm mt-2">
            Join us and start your journey ✨
          </p>
        </div>

        <form className="space-y-5" onSubmit={handleSubmit(onSubmit)} noValidate>
          {success && (
            <div className="bg-green-100 text-green-800 border border-green-200 px-4 py-2 rounded-xl text-sm mb-4">
            {success}
            </div>
          )}
          
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Full Name</label>
            <input
              type="text"
              id="reg-fullname"
              name="fullName"
              placeholder="Your full name"
              className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 outline-none transition"
               {...register("fullName")}
              autoComplete="name"
              />
             { errors.fullName && (
               <p className="text-red-600 text-sm mt-1">
               {errors.fullName.message}
              </p>
             )}
          
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              id="reg-email"
              name="email"
              placeholder="you@example.com"
              className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 outline-none transition"
              {...register("email")}
           />
            { errors.email && (
               <p className="text-red-600 text-sm mt-1">
               {errors.email.message}
              </p>
             )}
          
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Password</label>
            <input
              type={showPassword ? "text" : "password"}
              id="reg-password"
              name="password"
              placeholder="••••••••"
              className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 outline-none transition"
              {...register("password")}
              autoComplete="new-password"
            />
          </div>
        
         <div className="flex flex-col mt-2">
           <div className="flex items-center space-x-2 mb-1">
             <input
               type="checkbox"
               id="showPassword"
               checked={showPassword}
               onChange={(e) => setShowPassword(e.target.checked)}
               className="h-4 w-4 text-indigo-500 border-gray-300 rounded focus:ring-2 focus:ring-indigo-400 transition"
             />
             <label
               htmlFor="showPassword"
               className="text-sm text-gray-700 cursor-pointer select-none"
             >
               Show password
             </label>
           </div>

        {errors.password && (
          <p className="text-red-600 text-sm mt-1">
            {errors.password.message}
          </p>
        )}
      </div>

        <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">
              Confirm Password
            </label>
            <input
             id="reg-confirm"
             name="confirmPassword"
             type={showPassword ? "text" : "password"}
             placeholder="••••••••"
             {...register("confirmPassword")}
             autoComplete="new-password"
             className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 outline-none transition"
            />

           {errors.confirmPassword && (
           <p className="text-red-600 text-sm mt-1">
              {errors.confirmPassword.message}
           </p>
          )}
          </div>

          <div className="flex items-center gap-2 text-sm text-gray-600">
            <label className="flex items-center gap-2 text-sm text-gray-600">
            <input type="checkbox" {...register("terms")} className="w-4 h-4 accent-indigo-500"/>
             I agree to the Terms & Conditions
            </label>
          </div>
          
            {errors.terms && (
            <p className="text-red-600 text-sm mt-1">{errors.terms.message}</p>
             )}

          <button
            type="submit"
            className="w-full bg-indigo-500 hover:bg-indigo-600 text-white py-2.5 rounded-xl font-medium shadow-md hover:shadow-lg transition"
            disabled={!isValid || isSubmitting}>
            Create Account
          </button>

       
          <p className="text-center text-sm text-gray-600">
            Already have an account?{" "}
            <button type="button" className="text-indigo-600 font-medium hover:underline" onClick={onSwitchToLogin}>
              Login
            </button>
          </p>

        </form>
      </div>
    </div>
  );
}
