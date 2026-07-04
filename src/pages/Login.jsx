import React, { useContext, useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { FaApple } from "react-icons/fa";
import { BsMicrosoft } from "react-icons/bs";
import { DataContext } from "../comp/Context";

const Login = () => {
  const { formData, setFormData, handleChange, handleSubmit, logintoggel,
    setLogintoggel, } = useContext(DataContext)




  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col lg:flex-row">


        <div
          className="flex-wrap lg:flex lg:w-1/2 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1557683316-973673baf926?w=1000')",
          }}
        >
          <div className="w-full bg-black/40 flex justify-center items-center text-center p-10 text-white">
            <div>
              <h1 className="text-4xl font-bold">
                Welcome to <span className="text-cyan-300">Econ</span>
              </h1>

              <p className="mt-3 text-lg opacity-90">
                Best for high-end, artisanal, or mission-based brands
              </p>
            </div>
          </div>
        </div>


        <div className="w-full lg:w-1/2 flex justify-center items-center p-6">

          <div className="w-full max-w-sm">

            <h2 className="text-3xl font-bold text-center text-[#0075aa] mb-6">
              Econ
            </h2>



            <div className="flex bg-indigo-100 rounded-lg p-1 mb-6">

              <button
                type="button"
                onClick={() => setLogintoggel(false)}
                className={`flex-1 py-2 rounded-md transition-all duration-300 ${!logintoggel
                  ? "bg-[#0075aa] text-white"
                  : "text-gray-600"
                  }`}
              >
                Sign Up
              </button>

              <button
                type="button"
                onClick={() => setLogintoggel(true)}
                className={`flex-1 py-2 rounded-md transition-all duration-300 ${logintoggel
                  ? "bg-[#0075aa] text-white"
                  : "text-gray-600"
                  }`}
              >
                Sign In
              </button>
              

            </div>


            <div className="min-h-400px">

              {logintoggel ? (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="text-sm font-medium">Email Id</label>

                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter Email"
                      className="mt-2 w-full border rounded-lg px-4 py-2.5 outline-none focus:border-[#0075aa]"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium">Password</label>

                    <input
                      type="password"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="Enter Password"
                      className="mt-2 w-full border rounded-lg px-4 py-2.5 outline-none focus:border-[#0075aa]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#0075aa] text-white py-2.5 rounded-lg hover:bg-[#005f87]"
                  >
                    Sign In
                  </button>
                </form>

              ) : (<form className="space-y-5" onSubmit={handleSubmit}>

                <div>
                  <label className="text-sm font-medium">
                    Full Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    placeholder="Enter Name"
                    value={formData.name}
                    onChange={handleChange}
                    className="mt-2 w-full border rounded-lg px-4 py-2.5 outline-none focus:border-[#0075aa]"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium">
                    Email Id
                  </label>

                  <input
                    type="email"
                    name="email"
                    placeholder="Enter Email"
                    value={formData.email}
                    onChange={handleChange}
                    className="mt-2 w-full border rounded-lg px-4 py-2.5 outline-none focus:border-[#0075aa]"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium">
                    Password
                  </label>

                  <input
                    type="password"
                    name="password"
                    placeholder="Enter Password"
                    value={formData.password}
                    onChange={handleChange}
                    className="mt-2 w-full border rounded-lg px-4 py-2.5 outline-none focus:border-[#0075aa]"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium">
                    Confirm Password
                  </label>

                  <input
                    type="password"
                    name="confirmPassword"
                    placeholder="Confirm Password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className="mt-2 w-full border rounded-lg px-4 py-2.5 outline-none focus:border-[#0075aa]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#0075aa] text-white py-2.5 rounded-lg hover:bg-[#005f87] duration-300"
                >
                  Create Account
                </button>

              </form>

              )}

            </div>



            <div className="my-6 flex items-center">
              <div className="flex-1 border"></div>

              <p className="mx-3 text-gray-500 text-sm">
                OR
              </p>

              <div className="flex-1 border"></div>
            </div>



            <div className="flex justify-center gap-4">

              <button className="w-12 h-12 rounded-xl border flex items-center justify-center hover:shadow-lg transition">
                <FcGoogle size={24} />
              </button>

              <button className="w-12 h-12 rounded-xl border flex items-center justify-center hover:shadow-lg transition">
                <FaApple size={22} />
              </button>

              <button className="w-12 h-12 rounded-xl border flex items-center justify-center hover:shadow-lg transition">
                <BsMicrosoft size={20} />
              </button>

            </div>

            <p className="text-center text-xs text-gray-500 mt-6">
              By signing up, you agree to our Terms & Privacy Policy.
            </p>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Login;