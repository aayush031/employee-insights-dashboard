import React, { useEffect, useState } from "react";
import SalaryChart from "../components/charts/SalaryChart";
import CityMap from "../components/charts/CityMap";

export default function Analytics() {

    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        fetch("https://backend.jotish.in/backend_dev/gettabledata.php", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                username: "test",
                password: "123456",
            }),
        })
            .then((res) => res.json())
            .then((res) => {
                setData(Array.isArray(res) ? res : res.data || []);
                setLoading(false);
            });

    }, []);

    if (loading) {
        return <p className="p-6">Loading analytics...</p>;
    }

    return (
        <div className="p-6 flex flex-col gap-10">

            <h1 className="text-2xl font-bold">
                Salary Analytics
            </h1>

            <SalaryChart data={data} />

            <CityMap data={data} />

        </div>
    );
}