import {
    Routes, Route
} from "react-router-dom";

import LandingPage from "../../features/inicio/pages/LandingPage";
import MenuPage from "../../features/menu/pages/MenuPage";

const AppRouter = () => {
    return (
        <Routes>
            <Route path="/"
            element={<LandingPage />} />

            <Route path="/menu"
            element={<MenuPage />} />
        </Routes>
    )
}

export default AppRouter;