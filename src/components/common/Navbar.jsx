import { Link } from "react-router-dom";

export default function Navbar() {

    return (
        <div className="bg-gray-800 text-white p-3 flex gap-4">

            <Link to="/list">Employees</Link>

            <Link to="/analytics">Analytics</Link>

        </div>
    );
}