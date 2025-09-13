import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MainLayout from "./layout/MainLayout";
import Home from "./pages/Home";
import ElonJoylash from "./pages/ElonJoylash";
import PersonalInformation from "./pages/profile/PersonalInformation";
import Elons from "./pages/profile/Elons";
import FavoriteAds from "./pages/profile/FavoriteAds";
import Tariffs from "./pages/profile/Tariffs";

function App() {
  const routes = createBrowserRouter([
    {
      path: "/",
      element: <MainLayout />,
      children: [
        {
          index: true,
          element: <Home />,
        },
        {
          path: "/elonjoylash",
          element: <ElonJoylash />,
        },
        {
          path: "/personalInformation",
          element: <PersonalInformation />,
        },
        {
          path: "/elons",
          element: <Elons />,
        },
        {
          path: "/favorites",
          element: <FavoriteAds />,
        },
        {
          path: "/tariffs",
          element: <Tariffs />,
        },
      ],
    },
  ]);
  return <RouterProvider router={routes} />;
}

export default App;
