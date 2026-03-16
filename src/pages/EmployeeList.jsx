import React, { useEffect, useState } from "react";
import VirtualizedGrid from "../components/grid/VirtualizedGrid";

export default function EmployeeList() {

    const [data, setData] = useState([]);

    useEffect(() => {

        fetch("https://backend.jotish.in/backend_dev/gettabledata.php", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                username: "test",
                password: "123456"
            })
        })
            .then((res) => res.json())
            .then((result) => {
                console.log("API RESULT:", result);

            
                setData(result.TABLE_DATA.data);
            });

    }, []);

    return (
        <div className="p-6">

            <h1 className="text-2xl font-bold mb-4">
                Employee List
            </h1>
          
            <div className="grid grid-cols-3 font-bold border-b p-2 bg-gray-100 text-center">
                <span>Name</span>
                <span>Role</span>
                <span>Join Date</span>
                
            </div>






            {data.length === 0 ? (
                <p>Loading employees...</p>
            ) : (
                <VirtualizedGrid data={data} />
            )}

        </div>
    );
}
