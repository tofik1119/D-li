import {Route, Routes} from "react-router";
import HomePage from "./pages/HomePage/HomePage.tsx";
import FavouritePage from "./pages/FavouritePage/FavouritePage.tsx";
import BasketPage from "./pages/BasketPage/BasketPage.tsx";
import ProfilePage from "./pages/ProfilePage/ProfilePage.tsx";
import SearchPage from "./pages/SearchPage/SearchPage.tsx";
import FilterPage from "./pages/FilterPage/FilterPage.tsx";
import AppProvider from "@/context/AppContext/AppProvider.tsx";

function App() {

  return (
    <>
      <AppProvider>
        <Routes>
          <Route
            path="/"
            element={<HomePage />}
          />

          <Route
            path="/favourite"
            element={<FavouritePage />}
          />

          <Route
            path="/basket"
            element={<BasketPage />}
          />

          <Route
            path="/profile"
            element={<ProfilePage />}
          />

          <Route
            path="/search"
            element={<SearchPage />}
          />

          <Route
            path="/filter"
            element={<FilterPage />}
          />
        </Routes>
      </AppProvider>
    </>
  )
}

export default App
