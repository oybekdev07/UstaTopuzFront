import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MainLayout from "./layout/MainLayout";
import Home from "./pages/Home";
import ElonJoylash from "./pages/ElonJoylash";
import PersonalInformation from "./pages/profile/PersonalInformation";
import Elons from "./pages/profile/Elons";
import FavoriteAds from "./pages/profile/FavoriteAds";
import Tariffs from "./pages/profile/Tariffs";
import ElonKorish from "./ElonKorish";
import Signup from "./pages/Signup";
import Login from "./pages/Login";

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
        {
          path: "/ElonKorish/:id",
          element: <ElonKorish />,
        },
        {
          path: "/signup",
          element: <Signup />,
        },
        {
          path: "/login",
          element: <Login />,
        },
      ],
    },
  ]);
  return <RouterProvider router={routes} />;
}

export default App;
