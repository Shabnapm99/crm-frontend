import React from 'react'
import {Link} from 'react-router-dom'

function Navbar() {
    return (
        <nav className="w-full bg-[#111622] backdrop-blur-md shadow-sm fixed top-0 z-50 border-b border-slate-400">
            <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

                {/* Logo */}
                <h1 className="text-xl font-bold text-[#135bec]">
                    CRM
                </h1>

                {/* Links */}
                <div className="space-x-6 text-white font-medium">
                    <Link to="/" className="hover:text-[#135bec]">Home</Link>
                    <Link to="/login" className="hover:text-[#135bec]">Login</Link>
                    <Link
                        to="/sign-up"
                        className="bg-[#135bec] text-white px-4 py-2 rounded-lg hover:bg-[#02359b] transition"
                    >
                        Sign Up
                    </Link>
                </div>

            </div>
        </nav>
    )
}

export default Navbar