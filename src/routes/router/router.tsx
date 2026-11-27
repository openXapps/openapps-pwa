import { RouterProvider, createBrowserRouter } from "react-router"

// Root Layout
import RootLayout from "@/routes/landing/layout"
import RootHome from "@/routes/landing/home"
import ProtectedRoute from "@/routes/router/protected-route"

// Root Routes
import SignInUser from "@/routes/user/sign-in-user"
import SignUpUser from "@/routes/user/sign-up-user"
import UserProfile from "@/routes/user/user-profile"

// Apps
// import BookmarkerLayout from "../apps/bookmarker/layout"
// import BookmarkerHome from "@/routes/apps/bookmarker/home"
// import BookmarkerSettings from "@/routes/apps/bookmarker/settings"
// import BookmarkerAbout from "@/routes/apps/bookmarker/about"

// import Movies from "@/routes/apps/movies/placeholder"
// import CryptoPass from "@/routes/apps/cryptopass/placeholder"
// import MyList from "@/routes/apps/mylist/placeholder"
// import Notes from "@/routes/apps/notes/placeholder"

// import useAuth from "@/hooks/useAuth"
import { RouteId, routes } from "@/data/routes"
import { RouteError } from "./route-error"

export default function Router() {
  // const { getIsAuthorized, getIsAdmin } = useAuth()

  function HydrateFallback() {
    return <p>Loading...</p>
  }
  const router = createBrowserRouter([
    {
      path: routes[RouteId.HOME].path,
      element: <RootLayout />,
      ErrorBoundary: RouteError,
      HydrateFallback: HydrateFallback,
      children: [
        {
          index: true,
          element: <RootHome routeId={RouteId.HOME} />,
          loader: routes[RouteId.HOME].loader
        },
        {
          element: <ProtectedRoute isAuthorized={true} redirectPath="/" />,
          children: [
            {
              path: routes[RouteId.USER_SIGNIN].path,
              element: <SignInUser />,
              loader: routes[RouteId.USER_SIGNIN].loader
            },
            {
              path: routes[RouteId.USER_SIGNUP].path,
              element: <SignUpUser />,
              loader: routes[RouteId.USER_SIGNUP].loader
            },
            {
              path: routes[RouteId.USER_PROFILE].path,
              element: <UserProfile />,
              loader: routes[RouteId.USER_PROFILE].loader
            },
          ]
        },
      ]
    }
  ])

  return (
    <RouterProvider router={router} />
  )
}
