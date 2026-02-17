import { useState } from 'react';
import { useForm } from 'react-hook-form'
import { loginSchema } from '../validations/loginSchema';
import { yupResolver } from "@hookform/resolvers/yup";

export default function LoginForm({ onSwitchToRegister }) {
 const [showPassword, setShowPassword] = useState();
 const [success, setSuccess ] = useState(); 
 
  const {register, handleSubmit, 
        formState: {errors, isValid, isSubmitting } } = useForm({
        resolver: yupResolver(loginSchema),
        mode: 'onTouched'
        });

   function onSubmit (data) {
    console.log("LOGIN SUBMIT:", data);
    setSuccess("✅ Login UI submitted successfully (check console for data).")

   }
    
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white/90 backdrop-blur-md shadow-2xl rounded-3xl p-8">

        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Welcome Back</h1>
          <p className="text-gray-500 text-sm mt-2">
            Log in to your account ✨
          </p>
        </div>

        <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
        {success && (
        <div className="bg-green-100 text-green-800 border border-green-200 px-4 py-2 rounded-xl text-sm mb-4">
          {success}
        </div>
        )}


          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              {...register("email")}
              className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 outline-none transition"/>
              {errors.email && (
              <p className="text-red-600 text-sm mt-1">
                {errors.email.message}
              </p>
               )}

          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Password</label>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              {...register("password")}
              className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 outline-none transition"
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


          <button
            type="submit"
            className="w-full bg-indigo-500 hover:bg-indigo-600 text-white py-2.5 rounded-xl font-medium shadow-md hover:shadow-lg transition"
            disabled={ !isValid || isSubmitting }
          >
            Log In
          </button>

          <p className="text-center text-sm text-gray-600">
            Don’t have an account?{" "}
            <button type="button" className="text-indigo-600 font-medium hover:underline" onClick={onSwitchToRegister} >
              Create Account
            </button>
          </p>

        </form>
      </div>
    </div>
  );
}
