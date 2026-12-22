import {
    LayoutDashboard,
    Package,
    Plus,
    Users,
    Truck,
    ShoppingCart,
    ReceiptText,
    Wallet,
    BookOpen,
    BarChart3,
    Bell,
    Settings,
    X
} from "lucide-react";

import { Link, NavLink } from "react-router-dom";

const navGroups = [
    {
        label: "Workspace",
        items: [
            { label: "Dashboard", path: "/", icon: LayoutDashboard }
        ]
    },
    {
        label: "Business",
        items: [
            { label: "Products", path: "/products", icon: Package },
            { label: "Add Product", path: "/products/add", icon: Plus, exact: true },
            { label: "Customers", path: "/customers", icon: Users },
            { label: "Suppliers", path: "/suppliers", icon: Truck }
        ]
    },
    {
        label: "Operations",
        items: [
            { label: "Purchases", path: "/purchases", icon: ShoppingCart },
            { label: "Sales", path: "/sales", icon: ReceiptText },
            { label: "Expenses", path: "/expenses", icon: Wallet },
            { label: "Ledger", path: "/ledger", icon: BookOpen }
        ]
    },
    {
        label: "Insights",
        items: [
            { label: "Reports", path: "/reports", icon: BarChart3 }
        ]
    },
    {
        label: "Administration",
        items: [
            { label: "Notifications", path: "/notifications", icon: Bell },
            { label: "Settings", path: "/settings", icon: Settings }
        ]
    }
];

const isItemActive = (item, pathname) => {
    if (item.path === "/") {
        return pathname === "/" || pathname === "/dashboard";
    }

    if (item.exact) {
        return pathname === item.path;
    }

    if (item.path === "/products") {
        return pathname === "/products" || pathname.startsWith("/products/edit/");
    }

    return pathname === item.path || pathname.startsWith(`${item.path}/`);
};

const Sidebar = ({ isOpen = false, onClose = () => {} }) => {

    return (
        <aside
            id="primary-navigation"
            className={`app-sidebar${isOpen ? " app-sidebar--open" : ""}`}
            aria-label="Primary navigation"
        >
            <div className="app-sidebar__brand-row">
                <Link
                    className="app-sidebar__brand"
                    to="/dashboard"
                    onClick={onClose}
                    aria-label="BusinessOS home"
                >
                    <span className="app-sidebar__brand-mark">B</span>
                    <span>Business<span className="app-sidebar__brand-accent">OS</span></span>
                </Link>
                <button
                    type="button"
                    className="app-sidebar__close"
                    aria-label="Close navigation menu"
                    onClick={onClose}
                >
                    <X size={19} aria-hidden="true" />
                </button>
            </div>

            <nav className="app-sidebar__nav">
                {navGroups.map((group) => (
                    <section className="app-sidebar__group" key={group.label}>
                        <h2 className="app-sidebar__group-label">{group.label}</h2>
                        <div className="app-sidebar__links">
                            {group.items.map((item) => {
                                const Icon = item.icon;

                                return (
                                    <NavLink
                                        key={item.path}
                                        to={item.path}
                                        end={item.path === "/" || item.exact}
                                        isActive={(_, location) =>
                                            isItemActive(item, location.pathname)
                                        }
                                        className={({ isActive }) =>
                                            `app-sidebar__link${isActive ? " app-sidebar__link--active" : ""}`
                                        }
                                        onClick={onClose}
                                    >
                                        <Icon size={18} strokeWidth={1.8} aria-hidden="true" />
                                        <span>{item.label}</span>
                                    </NavLink>
                                );
                            })}
                        </div>
                    </section>
                ))}
            </nav>

            <div className="app-sidebar__footer">Enterprise workspace</div>
        </aside>
    );

};

export default Sidebar;