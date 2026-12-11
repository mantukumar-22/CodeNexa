
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useDispatch, useSelector} from 'react-redux';
import { useNavigate } from 'react-router';
import { loginUser } from '../authSlice';
import { useEffect } from 'react'

// Schema for form validation using Zod
const signupSchema = z.object({
    emailId : z.string().email("Invalid Email"),
    password : z.string().min(8, 'Password should contain atleast 8 char')
})


function Login () {

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { isAuthenticated } = useSelector((state) => state.auth);

    const {register, handleSubmit, formState: { errors }, } = useForm({resolver : zodResolver(signupSchema)});

    useEffect(() => {
        if(isAuthenticated) {
            navigate('/');
        }
    }, [isAuthenticated, navigate]);

    const onSubmit = (data) => {
        dispatch(loginUser(data))
    }
    return (

        // <div className="min-h-screen flex items-center justify-center p-4">
        //     <div className="card w-96 bg-base-100 shadow-xl">
        //         <div className="card-body">
        //             <h2 className="card-title justify-center text-3xl">Login LeetCode</h2>

        //             <form onSubmit={handleSubmit(onSubmit)}>

        //                 {/* emailId */}
        //                 <div className="form-control mt-4">
        //                     <label className="label">
        //                         <span className="label-text">Email</span>
        //                     </label>
        //                     <input
        //                         type="email"
        //                         placeholder="john@example.com"
        //                         className={`input input-bordered w-full ${errors.emailId ? 'input-error' : ''}`} // Ensure w-full for consistency
        //                         {...register('emailId')}
        //                     />
        //                     {errors.emailId && (
        //                         <span className="text-error text-sm mt-1">{errors.emailId.message}</span>
        //                     )}
        //                 </div>
        //                 {/* password */}
        //                 <div>
        //                     <label className="label">
        //                         <span className="label-text">Password</span>
        //                     </label>

        //                     <input 
        //                         type="pasword"
        //                         placeholder="••••••••"
        //                         // Added pr-10 (padding-right) to make space for the button
        //                         className={`input input-bordered w-full pr-10 ${errors.password ? 'input-error' : ''}`}
        //                         {...register('password')}
        //                     />

        //                     {errors.password && (
        //                         <span className="text-error text-sm mt-1">{errors.password.message}</span>
        //                     )}
        //                 </div>
        //                 {/* submit button */}

        //                 <div className="form-control mt-8 flex justify-center"> 
        //                     <button type="submit">Login</button>
        //                 </div>
        //             </form>
        //         </div>
        //     </div>
        // </div>


        <div className="min-h-screen flex items-center justify-center px-4 py-10 bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950">

            <div className="w-full max-w-md">

                {/* Logo */}
                <div className="text-center mb-8">
                    {/* <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-orange-500 shadow-lg shadow-orange-500/30 mb-4">
                        <span className="text-3xl font-bold text-white">L</span>
                    </div> */}

                    <h1 className="text-3xl font-bold text-white tracking-tight">
                        Welcome Back
                    </h1>

                    <p className="text-slate-400 mt-2">
                        Sign in to continue your coding journey
                    </p>
                </div>

                {/* Login Card */}
                <div className="card bg-slate-900/80 border border-slate-700/70 shadow-2xl rounded-3xl backdrop-blur-xl">
                    <div className="card-body p-7 sm:p-9">

                        <h2 className="text-2xl font-bold text-white text-center mb-2">
                            Login to LeetCode
                        </h2>

                        <p className="text-slate-400 text-sm text-center mb-5">
                            Enter your credentials to access your account
                        </p>

                        <form onSubmit={handleSubmit(onSubmit)}>

                            {/* Email */}
                            <div className="form-control mt-3">
                                <label className="label">
                                    <span className="label-text text-slate-200 font-medium">
                                        Email Address
                                    </span>
                                </label>

                                <input
                                    type="email"
                                    placeholder="john@example.com"
                                    className={`input w-full bg-slate-800 border-slate-700 text-white placeholder:text-slate-500 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 rounded-xl h-12 ${
                                        errors.emailId ? 'input-error' : ''
                                    }`}
                                    {...register('emailId')}
                                />

                                {errors.emailId && (
                                    <span className="text-error text-sm mt-1">
                                        {errors.emailId.message}
                                    </span>
                                )}
                            </div>

                            {/* Password */}
                            <div className="form-control mt-4">
                                <label className="label">
                                    <span className="label-text text-slate-200 font-medium">
                                        Password
                                    </span>
                                </label>

                                <input
                                    type="password"
                                    placeholder="Enter your password"
                                    className={`input w-full bg-slate-800 border-slate-700 text-white placeholder:text-slate-500 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 rounded-xl h-12 ${
                                        errors.password ? 'input-error' : ''
                                    }`}
                                    {...register('password')}
                                />

                                {errors.password && (
                                    <span className="text-error text-sm mt-1">
                                        {errors.password.message}
                                    </span>
                                )}
                            </div>

                            {/* Submit */}
                            <div className="mt-8">
                                <button
                                    type="submit"
                                    className="btn w-full h-12 min-h-12 border-none rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-base font-semibold shadow-lg shadow-orange-500/20 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
                                >
                                    Login to Account
                                </button>
                            </div>

                        </form>

                        {/* Footer */}
                        <div className="divider before:bg-slate-700 after:bg-slate-700 text-slate-500 text-xs mt-7">
                            HAPPY CODING
                        </div>

                        <p className="text-center text-slate-500 text-xs mt-2">
                            Secure login · Keep learning · Keep growing
                        </p>

                    </div>
                </div>

                {/* <p className="text-center text-slate-500 text-sm mt-7">
                    © 2026 LeetCode Platform. All rights reserved.
                </p> */}

            </div>
        </div>

    )
}

export default Login