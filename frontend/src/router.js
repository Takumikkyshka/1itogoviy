import { createBrowserRouter } from "react-router";
import IndexPage from "./pages/IndexPage";
import MainLayout from "./pages/MainLayout";
import CategoriesPage from "./pages/CategoriesPage";
import SalePage from "./pages/SalePage";
import ProductsPage from "./pages/ProductsPage";
import ProductPage from "./pages/ProductPage";
import NotFoundPage from "./pages/NotFoundPage";
import CategoriesProductPage from "./pages/CategoriesProductPage";
import CartPage from "./pages/CartPage";

export const router = createBrowserRouter([
    {
        Component: MainLayout,
        children: [
            {
                index: true,
                Component: IndexPage
            },
            {
                path: 'categories',
                Component: CategoriesPage
            },
            {
                path: 'sale',
                Component: SalePage
            },
            {
                path: 'products',
                Component: ProductsPage
            },
            {
                path: 'products/:id',
                Component: ProductPage
            },
            {
                path: 'categories/:id',
                Component: CategoriesProductPage
            },
            {
                path: 'cart',
                Component: CartPage
            },
            {
                path: 'NotFound',
                Component: NotFoundPage
            }
        ]
    }
]);