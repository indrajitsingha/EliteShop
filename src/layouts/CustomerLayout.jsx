import React from 'react'
import Navbar from './CustomerComponents/Navbar'
import Footer from './CustomerComponents/Footer'
import { Outlet } from 'react-router-dom'

const CustomerLayout = () => {
    return (
        <div className="min-h-screen bg-black text-white">
            {/* Header */}
            <Navbar />
            <Outlet />
            {/* Footer */}
            <Footer />
        </div>
    )
}

export default CustomerLayout