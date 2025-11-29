import React, { useContext } from "react";
import { AppContext } from "../Context/AppContext";

function Pagination() {
  const { page, totalPages, handlePageChange } = useContext(AppContext);

  return (
    <div className="bg-gradient-to-r from-blue-50 via-white to-blue-50 shadow-md border-t border-blue-200 fixed w-full bottom-0 z-50">
      <div className="max-w-3xl mx-auto flex items-center justify-between py-3 px-4">
        <div className="flex gap-2">
          {page > 1 && (
            <button
              onClick={() => handlePageChange(page - 1)}
              className="px-3 py-1 rounded-full border border-blue-500 text-blue-600 font-medium 
                     bg-blue-50 hover:bg-blue-600 hover:text-white transition-all duration-200"
            >
              Previous
            </button>
          )}
          {page < totalPages && (
            <button
              onClick={() => handlePageChange(page + 1)}
              className="px-3 py-1 rounded-full border border-blue-500 text-blue-600 font-medium 
                     bg-blue-50 hover:bg-blue-600 hover:text-white transition-all duration-200"
            >
              Next
            </button>
          )}
        </div>

        <div>
          <p className="text-gray-700 text-sm md:text-base font-medium tracking-wide">
            <span className="text-blue-600 font-bold text-base">{page}</span>
            <span className="mx-1 text-gray-500">/</span>
            <span className="text-gray-700 font-semibold">{totalPages}</span>
            <span className="ml-2 text-xs text-gray-500">Pages</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Pagination;
