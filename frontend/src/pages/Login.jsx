import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Eye,
  EyeOff,
  Lock,
  Mail,
  LogIn,
  ShieldCheck,
} from "lucide-react";

import useAuth from "../hooks/useAuth";

const Login = () => {
  const navigate = useNavigate();

  const { login } = useAuth();

  const [email, setEmail] = useState("");

  const [password, setPassword] =
    useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [error, setError] =
    useState("");

  const [loading, setLoading] =
    useState(false);


  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");

    setLoading(true);

    try {

      const result = await login(
        email,
        password
      );


      if (result?.success === false) {

        setError(
          result?.message ||
          "Invalid email or password."
        );

        return;

      }


      navigate("/dashboard");

    } catch (error) {

      setError(
        error?.message ||
        "Unable to login. Please try again."
      );

    } finally {

      setLoading(false);

    }

  };


  return (

    <div className="min-h-screen bg-[#eef1f3]">


      {/* Background */}

      <div className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-8">


        {/* Decorative Background */}

        <div className="absolute inset-0">


          <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-[#dce5e9] blur-3xl opacity-60" />


          <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-[#d6dfe4] blur-3xl opacity-60" />


        </div>



        {/* Login Container */}

        <div className="relative z-10 grid w-full max-w-5xl overflow-hidden rounded-3xl border border-[#d4d9de] bg-[#f7f8f9] shadow-2xl lg:grid-cols-2">


          {/* ============================================ */}
          {/* LEFT SIDE - BRANDING */}
          {/* ============================================ */}

          <div className="relative hidden min-h-[620px] flex-col justify-between overflow-hidden bg-[#40515d] p-10 lg:flex">


            {/* Background Shapes */}

            <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full border border-[#71808c]/30" />


            <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full border border-[#71808c]/20" />


            <div className="absolute right-12 top-32 h-40 w-40 rounded-full bg-[#526b78]/30 blur-3xl" />


            {/* Brand */}

            <div className="relative">


              <div className="flex items-center gap-3">


                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e7ecef] shadow-lg">


                  <ShieldCheck
                    size={25}
                    className="text-[#40515d]"
                  />


                </div>



                <div>


                  <p className="text-lg font-bold text-white">

                    Project Monitor

                  </p>


                  <p className="text-xs text-[#c7d0d6]">

                    Management System

                  </p>


                </div>


              </div>


            </div>



            {/* Main Content */}

            <div className="relative">


              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#c7d0d6]">

                Project Management

              </p>



              <h1 className="mt-5 text-4xl font-bold leading-tight text-white">

                Manage projects.

                <br />

                Track progress.

                <br />

                Make better decisions.

              </h1>



              <p className="mt-6 max-w-md text-sm leading-7 text-[#d5dde1]">

                Monitor your projects, analyze risks,
                manage tasks, and track performance
                from one centralized workspace.

              </p>



              {/* Features */}

              <div className="mt-10 space-y-4">


                <div className="flex items-center gap-3">


                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#526b78]">


                    <ShieldCheck
                      size={17}
                      className="text-white"
                    />


                  </div>


                  <p className="text-sm text-[#e6ebee]">

                    Secure project management

                  </p>


                </div>



                <div className="flex items-center gap-3">


                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#526b78]">


                    <div className="h-2 w-2 rounded-full bg-white" />


                  </div>


                  <p className="text-sm text-[#e6ebee]">

                    Real-time project monitoring

                  </p>


                </div>



                <div className="flex items-center gap-3">


                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#526b78]">


                    <div className="flex gap-1">

                      <span className="h-3 w-1 rounded-full bg-white" />

                      <span className="h-4 w-1 rounded-full bg-white" />

                      <span className="h-2 w-1 rounded-full bg-white" />

                    </div>


                  </div>


                  <p className="text-sm text-[#e6ebee]">

                    Advanced analytics and insights

                  </p>


                </div>


              </div>


            </div>



            {/* Footer */}

            <div className="relative text-xs text-[#aebbc3]">

              © 2026 Project Monitor System

            </div>


          </div>



          {/* ============================================ */}
          {/* RIGHT SIDE - LOGIN FORM */}
          {/* ============================================ */}

          <div className="flex min-h-[620px] items-center justify-center bg-[#f7f8f9] p-6 sm:p-10">


            <div className="w-full max-w-md">


              {/* Mobile Logo */}

              <div className="mb-10 flex items-center gap-3 lg:hidden">


                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#526b78] text-white shadow-sm">


                  <ShieldCheck size={24} />


                </div>



                <div>


                  <p className="text-lg font-bold text-[#26323d]">

                    Project Monitor

                  </p>


                  <p className="text-xs text-[#71808c]">

                    Management System

                  </p>


                </div>


              </div>



              {/* Heading */}

              <div>


                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#71808c]">

                  Welcome Back

                </p>



                <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#26323d]">

                  Sign in to your account

                </h2>



                <p className="mt-3 text-sm leading-6 text-[#71808c]">

                  Enter your credentials to access
                  your project workspace.

                </p>


              </div>



              {/* Error Message */}

              {error && (

                <div className="mt-6 rounded-xl border border-[#e7bcbc] bg-[#f8eeee] px-4 py-3 text-sm text-[#a84f4f]">


                  {error}


                </div>

              )}



              {/* Form */}

              <form
                onSubmit={handleSubmit}
                className="mt-8 space-y-5"
              >


                {/* Email */}

                <div>


                  <label className="mb-2 block text-sm font-semibold text-[#40515d]">

                    Email Address

                  </label>



                  <div className="relative">


                    <Mail
                      size={19}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#71808c]"
                    />



                    <input
                      type="email"
                      value={email}
                      onChange={(event) =>
                        setEmail(
                          event.target.value
                        )
                      }
                      placeholder="Enter your email"
                      required
                      className="h-12 w-full rounded-xl border border-[#d4d9de] bg-[#eef1f3] pl-12 pr-4 text-sm text-[#26323d] outline-none transition placeholder:text-[#98a4ad] focus:border-[#71808c] focus:bg-white focus:ring-4 focus:ring-[#dce5e9]"
                    />


                  </div>


                </div>



                {/* Password */}

                <div>


                  <label className="mb-2 block text-sm font-semibold text-[#40515d]">

                    Password

                  </label>



                  <div className="relative">


                    <Lock
                      size={19}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#71808c]"
                    />



                    <input
                      type={
                        showPassword
                          ? "text"
                          : "password"
                      }
                      value={password}
                      onChange={(event) =>
                        setPassword(
                          event.target.value
                        )
                      }
                      placeholder="Enter your password"
                      required
                      className="h-12 w-full rounded-xl border border-[#d4d9de] bg-[#eef1f3] pl-12 pr-12 text-sm text-[#26323d] outline-none transition placeholder:text-[#98a4ad] focus:border-[#71808c] focus:bg-white focus:ring-4 focus:ring-[#dce5e9]"
                    />



                    <button
                      type="button"
                      onClick={() =>
                        setShowPassword(
                          !showPassword
                        )
                      }
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-[#71808c] transition hover:text-[#40515d]"
                    >


                      {showPassword ? (

                        <EyeOff size={19} />

                      ) : (

                        <Eye size={19} />

                      )}


                    </button>


                  </div>


                </div>



                {/* Remember / Forgot */}

                <div className="flex items-center justify-between">


                  <label className="flex cursor-pointer items-center gap-2 text-sm text-[#71808c]">


                    <input
                      type="checkbox"
                      className="h-4 w-4 rounded border-[#c5ced4] accent-[#526b78]"
                    />


                    Remember me


                  </label>



                  <button
                    type="button"
                    className="text-sm font-medium text-[#526b78] transition hover:text-[#26323d]"
                  >

                    Forgot password?

                  </button>


                </div>



                {/* Login Button */}

                <button
                  type="submit"
                  disabled={loading}
                  className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#40515d] text-sm font-semibold text-white shadow-sm transition hover:bg-[#33414c] disabled:cursor-not-allowed disabled:opacity-70"
                >


                  {loading ? (

                    <>

                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />

                      Signing in...

                    </>

                  ) : (

                    <>

                      <LogIn size={18} />

                      Sign In

                    </>

                  )}


                </button>


              </form>



              {/* Security Info */}

              <div className="mt-8 rounded-2xl border border-[#dce1e5] bg-[#eef1f3] p-4">


                <div className="flex gap-3">


                  <div className="mt-0.5">


                    <ShieldCheck
                      size={18}
                      className="text-[#526b78]"
                    />


                  </div>



                  <div>


                    <p className="text-sm font-semibold text-[#40515d]">

                      Secure Access

                    </p>


                    <p className="mt-1 text-xs leading-5 text-[#71808c]">

                      Your workspace is protected
                      with role-based access control.

                    </p>


                  </div>


                </div>


              </div>



              {/* Footer */}

              <p className="mt-8 text-center text-xs text-[#8a98a3]">


                Project Monitoring & Management System


              </p>


            </div>


          </div>


        </div>


      </div>


    </div>

  );

};

export default Login;