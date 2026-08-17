import { Routes, Route } from "react-router-dom";

import Login from "../pages/auth/Login";

import Dashboard from "../pages/dashboard/Dashboard";

import ProductList from "../pages/products/ProductList";
import AddProduct from "../pages/products/AddProduct";
import EditProduct from "../pages/products/EditProduct";

import CustomerList from "../pages/customers/CustomerList";
import AddCustomer from "../pages/customers/AddCustomer";
import EditCustomer from "../pages/customers/EditCustomer";

import SupplierList from "../pages/suppliers/SupplierList";
import AddSupplier from "../pages/suppliers/AddSupplier";
import EditSupplier from "../pages/suppliers/EditSupplier";

import PurchaseList from "../pages/purchases/PurchaseList";
import AddPurchase from "../pages/purchases/AddPurchase";
import PurchaseEdit from "../pages/purchases/PurchaseEdit";

import SalesList from "../pages/sales/SalesList";
import AddSale from "../pages/sales/AddSale";
import EditSale from "../pages/sales/EditSale";
import SaleInvoice from "../pages/sales/SaleInvoice";

import ExpenseList from "../pages/expenses/ExpenseList";
import AddExpense from "../pages/expenses/AddExpense";
import EditExpense from "../pages/expenses/EditExpense";

import LedgerList from "../pages/ledger/LedgerList";

import Reports from "../pages/reports/Reports";
import Notifications from "../pages/notifications/Notifications";
import Settings from "../pages/settings/Settings";

import ProtectedRoute from "./ProtectedRoute";
import DashboardLayout from "../layouts/DashboardLayout";

const AppRoutes = () => {

    return (

        <Routes>

            {/* =========================
                PUBLIC
            ========================= */}

            <Route
                path="/login"
                element={<Login />}
            />

            {/* =========================
                PROTECTED
            ========================= */}

            <Route element={<ProtectedRoute />}>

                <Route element={<DashboardLayout />}>

                    {/* Dashboard */}
                    <Route
                        path="/"
                        element={<Dashboard />}
                    />

                    <Route
                        path="/dashboard"
                        element={<Dashboard />}
                    />

                    {/* Products */}
                    <Route
                        path="/products"
                        element={<ProductList />}
                    />

                    <Route
                        path="/products/add"
                        element={<AddProduct />}
                    />

                    <Route
                        path="/products/edit/:id"
                        element={<EditProduct />}
                    />

                    {/* Customers */}
                    <Route
                        path="/customers"
                        element={<CustomerList />}
                    />

                    <Route
                        path="/customers/add"
                        element={<AddCustomer />}
                    />

                    <Route
                        path="/customers/edit/:id"
                        element={<EditCustomer />}
                    />

                    {/* Suppliers */}
                    <Route
                        path="/suppliers"
                        element={<SupplierList />}
                    />

                    <Route
                        path="/suppliers/add"
                        element={<AddSupplier />}
                    />

                    <Route
                        path="/suppliers/edit/:id"
                        element={<EditSupplier />}
                    />

                    {/* Purchases */}
                  <Route path="/purchases" element={<PurchaseList />} />
<Route path="/purchases/add" element={<AddPurchase />} />
<Route path="/purchases/edit/:id" element={<PurchaseEdit />} />
                    {/* Sales */}
                    <Route
                        path="/sales"
                        element={<SalesList />}
                    />

                    <Route
                        path="/sales/add"
                        element={<AddSale />}
                    />

                    <Route
                        path="/sales/edit/:id"
                        element={<EditSale />}
                    />

                    <Route
                        path="/sales/invoice/:id"
                        element={<SaleInvoice />}
                    />

                    {/* Expenses */}
                    <Route
                        path="/expenses"
                        element={<ExpenseList />}
                    />

                    <Route
                        path="/expenses/add"
                        element={<AddExpense />}
                    />

                    <Route
                        path="/expenses/edit/:id"
                        element={<EditExpense />}
                    />

                    {/* Ledger */}
                    <Route
                        path="/ledger"
                        element={<LedgerList />}
                    />

                    {/* Reports */}
                    <Route
                        path="/reports"
                        element={<Reports />}
                    />

                    {/* Notifications */}
                    <Route
                        path="/notifications"
                        element={<Notifications />}
                    />

                    {/* Settings */}
                    <Route
                        path="/settings"
                        element={<Settings />}
                    />

                </Route>

            </Route>

            {/* Fallback */}
            <Route
                path="*"
                element={<Login />}
            />

        </Routes>
    );
};

export default AppRoutes;