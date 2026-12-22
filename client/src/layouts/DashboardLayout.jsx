import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { useState } from "react";
import { Outlet } from "react-router-dom";

const DashboardLayout = () => {
    const [mobileNavOpen, setMobileNavOpen] = useState(false);

    return (
        <div className="app-shell">
            <Sidebar
                isOpen={mobileNavOpen}
                onClose={() => setMobileNavOpen(false)}
            />

            {mobileNavOpen && (
                <button
                    type="button"
                    className="app-shell__scrim"
                    aria-label="Close navigation menu"
                    onClick={() => setMobileNavOpen(false)}
                />
            )}

            <div className="app-shell__workspace">
                <Navbar
                    isMenuOpen={mobileNavOpen}
                    onMenuClick={() => setMobileNavOpen(true)}
                />
                <main className="app-shell__content">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;