import React from 'react'
import Header from '../components/Header'
import { useLocation, useNavigate } from 'react-router-dom'
import Blogs from '../components/Blogs';
import Pagination from '../components/Pagination';
import { IoMdArrowRoundBack } from "react-icons/io";

function Category() {

    const location = useLocation();
    const navigate = useNavigate();

    const category = location.pathname.split("/").at(-1);

    return (
        <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-blue-50 overflow-hidden">
            <Header />
            <div className="max-w-3xl mx-auto px-4 py-6 flex flex-col gap-4">
                <button
                    onClick={() => navigate(-1)}
                    className="px-3 py-1 w-fit rounded-full border border-blue-500 text-blue-600 font-medium bg-blue-50 hover:bg-blue-600 hover:text-white transition-all duration-200"
                >
                    Back
                </button>
                <h2 className="text-lg md:text-xl font-bold text-gray-800 tracking-wide">
                    Blogs On{" "}
                    <span className="text-indigo-600 italic underline">{category}</span>
                </h2>
            </div>
            <Blogs />
            <Pagination />
        </div>
    )
}

export default Category
