import "./App.css";
import { Route, Routes } from "react-router";
import { SiteLayout } from "./features/site-layout/SiteLayout";
import { Home } from "./pages/home/Home";
import { paths } from "./routes";
import { Auth } from "./pages/auth/Auth";
import { Account } from "./pages/account/Account";
import { NotFound } from "./pages/NotFound/NotFound";
import { Favorites } from "./pages/favorites/Favorites";
import { WatchLater } from "./pages/watch-list/WatchLater";

function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<Home />} />
        <Route path={paths.auth} element={<Auth />} />
        <Route path={paths.account} element={<Account />} />
        <Route path={paths.favorites} element={<Favorites />} />
        <Route path={paths.watchLater} element={<WatchLater />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
