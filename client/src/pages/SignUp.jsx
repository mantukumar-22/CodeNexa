
import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, NavLink } from 'react-router';
import { registerUser } from '../authSlice';

const signupSchema = z.object({
  firstName: z.string().min(3, "Minimum character should be 3"),
  emailId: z.string().email("Invalid Email"),
  password: z.string().min(8, "Password is too weak")
});

function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, loading } = useSelector((state) => state.auth); // Removed error as it wasn't used

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(signupSchema) });

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  const onSubmit = (data) => {
    dispatch(registerUser(data));
  };

  return (
    // <div className="min-h-screen flex items-center justify-center p-4 bg-white-200"> {/* Added a light bg for contrast */}
    //   <div className="card w-96 bg-base-100 shadow-xl">
    //     <div className="card-body">
    //       <h2 className="card-title justify-center text-3xl mb-6">Leetcode</h2> {/* Added mb-6 for spacing */}
    //       <form onSubmit={handleSubmit(onSubmit)}>
    //         {/* First Name Field */}
    //         <div className="form-control">
    //           <label className="label">
    //             <span className="label-text">First Name</span>
    //           </label>
    //           <input
    //             type="text"
    //             placeholder="John"
    //             className={`input input-bordered w-full ${errors.firstName ? 'input-error' : ''}`} 
    //             {...register('firstName')}
    //           />
    //           {errors.firstName && (
    //             <span className="text-error text-sm mt-1">{errors.firstName.message}</span>
    //           )}
    //         </div>

    //         {/* Email Field */}
    //         <div className="form-control mt-4">
    //           <label className="label">
    //             <span className="label-text">Email</span>
    //           </label>
    //           <input
    //             type="email"
    //             placeholder="john@example.com"
    //             className={`input input-bordered w-full ${errors.emailId ? 'input-error' : ''}`} // Ensure w-full for consistency
    //             {...register('emailId')}
    //           />
    //           {errors.emailId && (
    //             <span className="text-error text-sm mt-1">{errors.emailId.message}</span>
    //           )}
    //         </div>

    //         {/* Password Field with Toggle */}
    //         <div className="form-control mt-4">
    //           <label className="label">
    //             <span className="label-text">Password</span>
    //           </label>
    //           <div className="relative">
    //             <input
    //               type={showPassword ? "text" : "password"}
    //               placeholder="••••••••"
    //               // Added pr-10 (padding-right) to make space for the button
    //               className={`input input-bordered w-full pr-10 ${errors.password ? 'input-error' : ''}`}
    //               {...register('password')}
    //             />
    //             <button
    //               type="button"
    //               className="absolute top-1/2 right-3 transform -translate-y-1/2 text-gray-500 hover:text-gray-700" // Added transform for better centering, styling
    //               onClick={() => setShowPassword(!showPassword)}
    //               aria-label={showPassword ? "Hide password" : "Show password"} // Accessibility
    //             >
    //               {showPassword ? (
    //                 <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    //                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
    //                 </svg>
    //               ) : (
    //                 <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    //                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    //                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
    //                 </svg>
    //               )}
    //             </button>
    //           </div>
    //           {errors.password && (
    //             <span className="text-error text-sm mt-1">{errors.password.message}</span>
    //           )}
    //         </div>

    //         {/* Submit Button */}
    //         <div className="form-control mt-8 flex justify-center"> 
    //           <button
    //             type="submit"
    //             className={`btn btn-primary ${loading ? 'loading' : ''}`}
    //             disabled={loading}
    //           >
    //             {loading ? 'Signing Up...' : 'Sign Up'}
    //           </button>
    //         </div>
    //       </form>

    //       {/* Login Redirect */}
    //       <div className="text-center mt-6"> {/* Increased mt for spacing */}
    //         <span className="text-sm">
    //           Already have an account?{' '}
    //           <NavLink to="/login" className="link link-primary">
    //             Login
    //           </NavLink>
    //         </span>
    //       </div>
    //     </div>
    //   </div>
    // </div>



  // <div className="min-h-screen flex items-center justify-center bg-base-200 px-4 py-10">

  //   <div className="card w-full max-w-md bg-base-100 shadow-2xl border border-base-300">
  //     <div className="card-body p-8">

  //       {/* Heading */}
  //       <div className="text-center mb-6">
  //         <h2 className="text-3xl font-bold text-primary">
  //           LeetCode
  //         </h2>
  //         <p className="text-base-content/60 mt-2">
  //           Create your account to get started
  //         </p>
  //       </div>

  //       <form onSubmit={handleSubmit(onSubmit)}>

  //         {/* First Name */}
  //         <div className="form-control mb-4">
  //           <label className="label">
  //             <span className="label-text font-semibold">First Name</span>
  //           </label>

  //           <input
  //             type="text"
  //             placeholder="Enter your first name"
  //             className={`input input-bordered w-full focus:input-primary ${
  //               errors.firstName ? "input-error" : ""
  //             }`}
  //             {...register("firstName")}
  //           />

  //           {errors.firstName && (
  //             <span className="text-error text-sm mt-1">
  //               {errors.firstName.message}
  //             </span>
  //           )}
  //         </div>

  //         {/* Email */}
  //         <div className="form-control mb-4">
  //           <label className="label">
  //             <span className="label-text font-semibold">Email Address</span>
  //           </label>

  //           <input
  //             type="email"
  //             placeholder="john@example.com"
  //             className={`input input-bordered w-full focus:input-primary ${
  //               errors.emailId ? "input-error" : ""
  //             }`}
  //             {...register("emailId")}
  //           />

  //           {errors.emailId && (
  //             <span className="text-error text-sm mt-1">
  //               {errors.emailId.message}
  //             </span>
  //           )}
  //         </div>

  //         {/* Password */}
  //         <div className="form-control mb-6">
  //           <label className="label">
  //             <span className="label-text font-semibold">Password</span>
  //           </label>

  //           <div className="relative">
  //             <input
  //               type={showPassword ? "text" : "password"}
  //               placeholder="Enter your password"
  //               className={`input input-bordered w-full pr-12 focus:input-primary ${
  //                 errors.password ? "input-error" : ""
  //               }`}
  //               {...register("password")}
  //             />

  //             <button
  //               type="button"
  //               className="absolute right-3 top-1/2 -translate-y-1/2 text-base-content/60 hover:text-primary"
  //               onClick={() => setShowPassword(!showPassword)}
  //               aria-label={showPassword ? "Hide password" : "Show password"}
  //             >
  //               {showPassword ? (
  //                 <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
  //                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M3 3l18 18" />
  //                 </svg>
  //               ) : (
  //                 <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
  //                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
  //                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
  //                 </svg>
  //               )}
  //             </button>
  //           </div>

  //           {errors.password && (
  //             <span className="text-error text-sm mt-1">
  //               {errors.password.message}
  //             </span>
  //           )}
  //         </div>

  //         {/* Submit Button */}
  //         <button
  //           type="submit"
  //           className={`btn btn-primary w-full text-base ${loading ? "loading" : ""}`}
  //           disabled={loading}
  //         >
  //           {loading ? "Signing Up..." : "Create Account"}
  //         </button>

  //       </form>

  //       {/* Login Redirect */}
  //       <div className="divider text-base-content/40">OR</div>

  //       <p className="text-center text-sm text-base-content/70">
  //         Already have an account?{" "}
  //         <NavLink
  //           to="/login"
  //           className="font-bold text-primary hover:underline"
  //         >
  //           Login
  //         </NavLink>
  //       </p>

  //     </div>
  //   </div>

  // </div>

    
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 px-4 py-10">

      <div className="w-full max-w-md">

        {/* Logo & Heading */}
        <div className="text-center mb-8">
          {/* <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-orange-500 shadow-xl shadow-orange-500/30 mb-5">
            <span className="text-white text-3xl font-extrabold">L</span>
          </div> */}

          <h1 className="text-3xl font-bold text-white tracking-tight">
            Create Account
          </h1>

          <p className="text-slate-400 mt-2">
            Start your coding journey with us
          </p>
        </div>

        {/* Signup Card */}
        <div className="card bg-slate-900/80 border border-slate-700/70 shadow-2xl rounded-3xl backdrop-blur-xl">
          <div className="card-body p-7 sm:p-9">

            {/* <div className="mb-5">
              <h2 className="text-2xl font-bold text-white">
                Sign Up
              </h2>
              <p className="text-sm text-slate-400 mt-1">
                Create your account to unlock all features.
              </p>
            </div> */}

            <form onSubmit={handleSubmit(onSubmit)}>

              {/* First Name */}
              <div className="form-control mb-5">
                <label className="label pb-2">
                  <span className="label-text font-medium text-slate-200">
                    First Name
                  </span>
                </label>

                <input
                  type="text"
                  placeholder="Enter your first name"
                  className={`input w-full h-12 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder:text-slate-500 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 ${
                    errors.firstName ? "input-error" : ""
                  }`}
                  {...register("firstName")}
                />

                {errors.firstName && (
                  <span className="text-error text-sm mt-1">
                    {errors.firstName.message}
                  </span>
                )}
              </div>

              {/* Email */}
              <div className="form-control mb-5">
                <label className="label pb-2">
                  <span className="label-text font-medium text-slate-200">
                    Email Address
                  </span>
                </label>

                <input
                  type="email"
                  placeholder="john@example.com"
                  className={`input w-full h-12 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder:text-slate-500 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 ${
                    errors.emailId ? "input-error" : ""
                  }`}
                  {...register("emailId")}
                />

                {errors.emailId && (
                  <span className="text-error text-sm mt-1">
                    {errors.emailId.message}
                  </span>
                )}
              </div>

              {/* Password */}
              <div className="form-control mb-6">
                <label className="label pb-2">
                  <span className="label-text font-medium text-slate-200">
                    Password
                  </span>
                </label>

                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a strong password"
                    className={`input w-full h-12 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder:text-slate-500 pr-12 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 ${
                      errors.password ? "input-error" : ""
                    }`}
                    {...register("password")}
                  />

                  <button
                    type="button"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-orange-400 transition-colors"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-5 h-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M3 3l18 18"
                        />
                      </svg>
                    ) : (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-5 h-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                      </svg>
                    )}
                  </button>
                </div>

                {errors.password && (
                  <span className="text-error text-sm mt-1">
                    {errors.password.message}
                  </span>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className={`btn w-full h-12 min-h-12 rounded-xl bg-orange-500 hover:bg-orange-600 border-none text-white text-base font-semibold shadow-lg shadow-orange-500/20 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] ${
                  loading ? "loading" : ""
                }`}
                disabled={loading}
              >
                {loading ? "Signing Up..." : "Create Account"}
              </button>

            </form>

            {/* Divider */}
            <div className="divider before:bg-slate-700 after:bg-slate-700 text-slate-500 text-xs my-6">
              OR
            </div>

            {/* Login Redirect */}
            <p className="text-center text-sm text-slate-400">
              Already have an account?{" "}
              <NavLink
                to="/login"
                className="font-semibold text-orange-400 hover:text-orange-300 transition-colors hover:underline"
              >
                Login
              </NavLink>
            </p>

          </div>
        </div>

        {/* Footer */}
        {/* <p className="text-center text-slate-500 text-xs mt-7">
          Secure authentication · Start solving problems
        </p> */}

      </div>
    </div>

  );
}

export default Signup;























// import { useForm } from 'react-hook-form';
// import { zodResolver } from '@hookform/resolvers/zod';
// import { z } from 'zod';
// import { useDispatch, useSelector} from 'react-redux';
// import { useNavigate, NavLink } from 'react-router-dom';
// import { registerUser } from '../authSlice';
// import { useState, useEffect } from 'react'

// // Schema for form validation using Zod
// const signupSchema = z.object({
//     firstName : z.string().min(3, 'Name shuold contain atleast 3 char'),
//     emailId : z.string().email("Invalid Email"),
//     password : z.string().min(8, 'Password should contain atleast 8 char')
// })


// function SignUp () {

//     const [showPassword, setShowPassword] = useState(false);
//     const dispatch = useDispatch();
//     const navigate = useNavigate();
//     const { isAuthenticated, loading } = useSelector((state) => state.auth);
//     const {register, handleSubmit, formState: { errors }, } = useForm({resolver : zodResolver(signupSchema)});

//     useEffect(() => {
//         if (isAuthenticated) {
//             navigate('/');
//         }
//     }, [isAuthenticated, navigate]);
    
//     const onSubmit = (data) => {
//         dispatch(registerUser(data))
//     }
//     return (

//         <div className="min-h-screen flex items-center justify-center p-4">
//             <div className="card w-96 bg-base-100 shadow-xl">
//                 <div className="card-body">
//                     <h2 className="card-title justify-center text-3xl"> LeetCode </h2>

//                     <form onSubmit={handleSubmit(onSubmit)}>
//                         {/* FirstNeme  */}
//                         <div className="form-control">
//                             <label className="label">
//                                 <span className="label-text">First Name</span>
//                             </label>
//                             <input
//                                 type="text"
//                                 placeholder="John"
//                                 className={`input input-bordered w-full ${errors.firstName ? 'input-error' : ''}`} 
//                                 {...register('firstName')}
//                             />
//                             {errors.firstName && (
//                                 <span className="text-error text-sm mt-1">{errors.firstName.message}</span>
//                             )}
//                         </div>

//                         {/* emailId */}
//                         <div className="form-control mt-4">
//                             <label className="label">
//                                 <span className="label-text">Email</span>
//                             </label>
//                             <input
//                                 type="email"
//                                 placeholder="john@example.com"
//                                 className={`input input-bordered w-full ${errors.emailId ? 'input-error' : ''}`} // Ensure w-full for consistency
//                                 {...register('emailId')}
//                             />
//                             {errors.emailId && (
//                                 <span className="text-error text-sm mt-1">{errors.emailId.message}</span>
//                             )}
//                         </div>
//                         {/* Password Field with Toggle */}
//                         <div className="form-control mt-4">
//                             <label className="label">
//                                 <span className="label-text">Password</span>
//                             </label>
//                             <div className="relative">
//                                 <input
//                                     type={showPassword ? "text" : "password"}
//                                     placeholder="••••••••"
//                                     // Added pr-10 (padding-right) to make space for the button
//                                     className={`input input-bordered w-full pr-10 ${errors.password ? 'input-error' : ''}`}
//                                     {...register('password')}
//                                 />
//                                 <button
//                                     type="button"
//                                     className="absolute top-1/2 right-3 transform -translate-y-1/2 text-gray-500 hover:text-gray-700" // Added transform for better centering, styling
//                                     onClick={() => setShowPassword(!showPassword)}
//                                     aria-label={showPassword ? "Hide password" : "Show password"} // Accessibility
//                                 >
//                                     {showPassword ? (
//                                         <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
//                                         </svg>
//                                     ) : (
//                                         <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
//                                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
//                                         </svg>
//                                     )}
//                                 </button>
//                             </div>
//                             {errors.password && (
//                                 <span className="text-error text-sm mt-1">{errors.password.message}</span>
//                             )}
//                         </div>
                        
//                         {/* submit button */}

//                         <div className="form-control mt-8 flex justify-center"> 
//                             <button type="submit" className={`btn btn-primary ${loading ? 'loading' : ''}`} disabled={loading}>{loading ? 'Signing Up...' : 'Sign Up'}</button>
//                         </div>
//                     </form>

//                     {/* Login Redirect */}
//                     <div className="text-center mt-6"> {/* Increased mt for spacing */}
//                         <span className="text-sm">
//                         Already have an account?{' '}
//                         <NavLink to="/login" className="link link-primary">
//                             Login
//                         </NavLink>
//                         </span>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     )
// }

// export default SignUp






// import { useState } from "react"

// function SignUp () {
//     const [name, setName] = useState('');
//     const [email, setEmail] = useState('');
//     const [password, setPassword] = useState('');

//     const handleSubmit = (e) => {
//         e.preventDefault();
//         console.log(name, email, password)

//         // validation

//         // form ko submit kar denge
//         // backend submit
//     }
//     return (
//         <form onSubmit={handleSubmit} className="min-h-screen flex flex-col justify-center items-center gap-y-3">
//             <input type="text" value={name} placeholder="Enter your firstName" onChange={(e)=>setName(e.target.value)}></input>
//             <input type="text" value={email} placeholder="Enter your Email" onChange={(e)=>setEmail(e.target.value)}></input>
//             <input type="text" value={password} placeholder="Enter your Password" onChange={(e)=>setPassword(e.target.value)}></input>
//             <button type="submit">Submit</button>
//         </form>
//     )
// }