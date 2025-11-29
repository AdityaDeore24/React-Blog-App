import React from "react";

function NoFound({ title, desc }) {
  return (
    <div className="flex justify-center items-center mt-16">
      {" "}
      <div className="bg-white shadow-md rounded-xl p-6 border border-blue-100 max-w-md text-center">
        {" "}
        <p className="text-xl font-semibold text-blue-600">
          {" "}
          {title}{" "}
        </p>{" "}
        <p className="text-gray-500 mt-2 text-sm">
          {" "}
          {desc}{" "}
        </p>{" "}
      </div>{" "}
    </div>
  );
}

export default NoFound;
