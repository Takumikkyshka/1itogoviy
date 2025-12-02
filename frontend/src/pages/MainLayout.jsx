import { NavLink, Outlet } from "react-router";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function MainLayout() {


    return (
            <div className="container mx-auto">
                <Header></Header>

                <main><Outlet /></main>

                <Footer></Footer>
            </div>
    )
}
