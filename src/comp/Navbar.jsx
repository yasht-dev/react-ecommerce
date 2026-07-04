import React, { useContext, useState } from 'react';
import { FaLocationDot } from "react-icons/fa6";
import { FaShoppingCart } from "react-icons/fa";
import { IoMenu } from "react-icons/io5";
import { FiX } from "react-icons/fi";
import { Link } from 'react-router-dom';
import Location from './Location';
import { DataContext } from './Context';
import { useNavigate } from "react-router-dom";

function Navbar() {
    const { setcategory, totalItems, search, setSearch, currentUser, logout } = useContext(DataContext)

    const [showmanu, setshowmanu] = useState(false);

    const [showLogoutPopup, setShowLogoutPopup] = useState(false);
    const handleLogoutClick = () => {
        setShowLogoutPopup(true);
    };


    const navigate = useNavigate();

    const handleKeyDown = (e) => {
        if (e.key === "Enter" && search.trim()) {
            navigate("/searchproduct");
        }
    };

    const [open, setOpen] = useState(false);



    return (
        <>

            <div className="border-b border-gray-200 shadow-sm">
                <div className="bg-black text-gray-300 text-sm py-2 px-4 md:px-10 flex justify-between items-center">
                    <p>Welcome to Ecommerce</p>

                    <div className="flex items-center text-[#008ECC] gap-2">
                        <Location></Location>
                    </div>
                </div>

                <div className="flex justify-between items-center px-4 md:px-10 py-4">


                    <Link to="/">
                        <h2 onClick={() => setcategory("")} className="text-[#008ECC] text-3xl font-bold ">
                            Ecomm
                        </h2>
                    </Link>


                    <div className="md:block w-[35%]">
                        <input
                            type="text"
                            placeholder="Search products..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            onKeyDown={handleKeyDown}
                            className="w-full px-4 py-2 border rounded-full"
                        />
                    </div>


                    <div className='flex justify-center gap-2 items-center'>
                        <Link to="/cart" className='flex gap-1'>
                            <FaShoppingCart className="text-2xl cursor-pointer hover:text-[#008ECC] transition" />
                            <p className=' font-medium text-[#008ECC]'> {totalItems}</p>
                        </Link>


                        <div className="flex items-center gap-2">
                            {currentUser ? (
                                <button
                                    className="hidden md:block  font-medium px-6 py-2 rounded-lg"
                                    onClick={() => setOpen(!open)}
                                >
                                    <div className="w-10 h-10 rounded-full bg-[#008ECC] text-white flex items-center justify-center text-sm font-semibold uppercase">
                                        {currentUser?.name?.charAt(0)}
                                    </div>
                                </button>
                            ) : (
                                <Link
                                    to="/login"
                                    className="hidden md:block bg-[#008ECC] font-medium px-5 py-2 rounded-lg text-white"
                                >
                                    Login
                                </Link>
                            )}

                            {open && (<>
                                <div
                                    className="fixed inset-0 z-40"
                                    onClick={() => setOpen(false)}
                                ></div>
                                <div className="absolute right-5 top-22 mt-3 w-35 bg-white shadow-lg rounded-lg overflow-hidden z-50">

                                    <p onClick={() => setOpen(false)} className="px-4 py-3 hover:bg-gray-100 cursor-pointer transition">
                                        Wishlist ❤️
                                    </p>

                                    <p onClick={() => setOpen(false)} className="px-4 py-3 hover:bg-gray-100 cursor-pointer transition">
                                        Orders 📦
                                    </p>

                                    <p onClick={() => setOpen(false)} className="px-4 py-3 hover:bg-gray-100 cursor-pointer transition">
                                        Settings ⚙️
                                    </p>

                                    <button
                                        className="w-full text-left px-4 py-3 hover:bg-red-100 text-red-600 cursor-pointer transition border-t"
                                        onClick={() => {
                                            handleLogoutClick()
                                            setOpen(false)
                                            localStorage.removeItem("currentUser");
                                            navigate("/");
                                        }}
                                    >
                                        Logout, {currentUser.name}
                                    </button>

                                </div>
                            </>
                            )}

                        </div>

                        {showLogoutPopup && (
                            <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">

                                <div className="bg-white rounded-2xl shadow-2xl w-[90%] max-w-sm p-6 transform transition-all scale-100">


                                    <div className="flex justify-center mb-4">
                                        <div className="bg-red-100 text-red-600 p-3 rounded-full">
                                            ?
                                        </div>
                                    </div>


                                    <h2 className="text-xl font-semibold text-gray-800 text-center">
                                        Confirm Logout
                                    </h2>


                                    <p className="text-gray-500 text-sm text-center mt-2">
                                        Are you sure you want to logout from your account?
                                    </p>

                                    <div className="flex gap-3 mt-6">

                                        <button
                                            onClick={() => {
                                                logout();
                                                setShowLogoutPopup(false);
                                            }}
                                            className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 rounded-xl font-medium transition duration-200 shadow-md"
                                        >
                                            Yes, Logout
                                        </button>

                                        <button
                                            onClick={() => setShowLogoutPopup(false)}
                                            className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 rounded-xl font-medium transition duration-200"
                                        >
                                            Cancel
                                        </button>

                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Mobile Menu Icon */}

                        {showmanu ? (
                            <FiX
                                className="text-3xl md:hidden cursor-pointer z-50"
                                onClick={() => setshowmanu(false)}
                            />
                        ) : (
                            <IoMenu
                                className="text-3xl md:hidden cursor-pointer"
                                onClick={() => setshowmanu(true)}
                            />
                        )}
                    </div>

                </div>


                <ul className="hidden md:flex justify-center items-center gap-10 py-3 text-lg font-medium bg-white">
                    <Link to="/">
                        <li className="cursor-pointer hover:text-[#008ECC] transition" onClick={() => setcategory("")}>
                            Home
                        </li>
                    </Link>

                    <Link to="/mens">
                        <li className="cursor-pointer hover:text-[#008ECC] transition" onClick={() => setcategory("/category/men's clothing")} >
                            Mens
                        </li>
                    </Link>

                    <Link to="/womens">
                        <li className="cursor-pointer hover:text-[#008ECC] transition" onClick={() => setcategory("/category/women's clothing")} >
                            Womens
                        </li>
                    </Link>

                    <Link to="/kids">
                        <li className="cursor-pointer hover:text-[#008ECC] transition" onClick={() => setcategory("/category/jewelery")}>
                            jewelery
                        </li>
                    </Link>

                    <Link to="/contact">
                        <li className="cursor-pointer hover:text-[#008ECC] transition">
                            Contact
                        </li>
                    </Link>
                </ul>
            </div>


            {showmanu && (
                <div
                    className="fixed inset-0 bg-black/40 z-30"
                    onClick={() => setshowmanu(false)}
                />
            )}


            <div
                className={`fixed top-0 right-0 h-screen w-64 bg-white shadow-xl z-40 transform transition-transform duration-300 ${showmanu ? "translate-x-0" : "translate-x-full"
                    }`}
            >
                <ul className="flex flex-col items-center pt-24 gap-8 text-lg">
                    <Link to="/" onClick={() => {
                        setcategory(""),
                            setshowmanu(false)
                    }}>
                        <li className="">Home</li>
                    </Link>

                    <Link to="/mens" onClick={() => {
                        setcategory("/category/men's clothing"),
                            setshowmanu(false)
                    }}>
                        <li className="">Mens</li>
                    </Link>

                    <Link to="/womens" onClick={() => {
                        setcategory("/category/women's clothing"),
                            setshowmanu(false)
                    }}>
                        <li className=" ">Womens</li>
                    </Link>

                    <Link to="/kids" onClick={() => {
                        setcategory("/category/jewelery"),
                            setshowmanu(false)
                    }}>

                        <li className="">jewelery</li>
                    </Link>

                    <Link to="/contact" onClick={() => setshowmanu(false)}>
                        <li className="">Contact</li>
                    </Link>

                    {currentUser ? (
                        <button
                            className="w-full  px-4 py-3 text-center text-red-600 "
                            onClick={() => {
                                handleLogoutClick()
                                setOpen(false)
                                localStorage.removeItem("currentUser");
                                navigate("/");
                            }}
                        >
                            Logout, {currentUser.name}
                        </button>
                    ) : (
                        <Link
                            to="/login" onClick={() => {
                                setshowmanu(false)
                            }}
                            className="md:block bg-[#008ECC] font-medium px-6 py-2 rounded-lg text-white"
                        >
                            Login
                        </Link>
                    )}
                </ul>
            </div >
        </>
    );
}

export default Navbar;