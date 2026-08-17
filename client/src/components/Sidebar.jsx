import {
    LayoutDashboard,
    Package,
    Users,
    ShoppingCart,
    FileText,
    Bell,
    Settings
} from "lucide-react";

import { Link } from "react-router-dom";

const Sidebar = () => {

    return (

        <div className="w-64 h-screen bg-slate-900 text-white">

            <h1 className="text-2xl font-bold p-5">

                BusinessOS

            </h1>

            <nav className="flex flex-col gap-4 p-5">

                <Link to="/">
                    <LayoutDashboard /> Dashboard
                </Link>

                <Link to="/products">
    Products
</Link>

                <Link to="/customers">
    Customers
</Link>
<Link to="/suppliers">
    Suppliers
</Link>

                <Link to="/sales">
    Sales
</Link>

                <Link to="/reports">
                    <FileText /> Reports
                </Link>

                <Link to="/notifications">
                    <Bell /> Notifications
                </Link>
                <Link to="/products/add">
    Add Product
</Link>
<Link to="/purchases">
    Purchases
</Link>

                <Link to="/settings">
                    <Settings /> Settings
                </Link>

            </nav>

        </div>

    );

};

export default Sidebar;