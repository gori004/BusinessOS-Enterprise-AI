import Navbar from "../components/Navbar";
import { Outlet } from "react-router-dom";

const DashboardLayout = () => {

    return (
        <div
            style={{
                minHeight: "100vh",
                background: "#f8fafc"
            }}
        >

            <Navbar />

            <main
                style={{
                    width: "100%",
                    maxWidth: "1600px",
                    margin: "0 auto"
                }}
            >
                <Outlet />
            </main>

        </div>
    );
};

export default DashboardLayout;