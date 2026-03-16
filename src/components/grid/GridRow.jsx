import React from "react";
import { useNavigate } from "react-router-dom";

export default function GridRow({ row }) {

    const navigate = useNavigate();

    return (
        <div
            onClick={() => navigate(`/details/${row[0]}`)}
            className="grid grid-cols-3 border-b p-2 h-[40px] cursor-pointer hover:bg-gray-100"
        >
            <span className="text-center">{row[0]}</span>
            <span className="text-center">{row[1]}</span>
            <span className="text-center">₹{row[4]}</span>
        </div>
    );
}
