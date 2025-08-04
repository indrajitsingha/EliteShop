import { createBrowserRouter } from "react-router-dom";
import CustomerLayout from "../layouts/CustomerLayout";
import Home from "../pages/customer/Home";

const CustomerRoutes = createBrowserRouter([
    {
        path: "/",
        element: <CustomerLayout />,
        children: [
            { index: true, element: <Home /> },
        ]
    }
])
export default CustomerRoutes