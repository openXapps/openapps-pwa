import type { LoaderFunctionArgs } from "react-router"
import type { TRoute } from "@/types/route-types"

// Loader functions
import { appModuleLoader } from "@/lib/route-loaders"

/**
 * Default loader function for routes that do not have a specific loader defined.
 * @param request - The request object from the loader function arguments.
 * @param params - The route parameters from the loader function arguments.
 * @returns A promise resolving to the loaded data.
 */
function defaultLoader<T>(args: LoaderFunctionArgs): Promise<T> {
  const requestUrl = new URL(args.request.url)
  const path = requestUrl.pathname
  const paramsString = JSON.stringify(args.params)
  console.log(`Default loader for path: ${path} with params: ${paramsString}`)
  return Promise.resolve([{ data: {} }] as T)
}

/**
 * Route Id enums
 */
export const RouteId = {
  HOME: 0,
  USER_PROFILE: 1,
  USER_SIGNIN: 2,
  USER_SIGNUP: 3,
  BOOKMARKER_HOME: 4,
  SIMILAR: 5,
  MOVIE_BIOGRAPHY: 6,
  FILTER_BY_YEAR: 7,
  FILTER_BY_KEYWORD: 8,
  FILTER_BY_CAST: 9,
  FILTER_BY_CREW: 10,
  ABOUT: 11,
}

export type TRouteId = typeof RouteId[keyof typeof RouteId]

export const routes: TRoute[] = [
  {
    path: "/",
    title: "OpenApps",
    loader: appModuleLoader
  },
  {
    path: "/user",
    title: "My User profile",
    loader: defaultLoader
  },
  {
    path: "/signin",
    title: "Sign In",
    loader: defaultLoader
  },
  {
    path: "/signup",
    title: "Sign Up",
    loader: defaultLoader
  },
  // {
  //   path: "/bookmarker",
  //   title: "BookMARKER",
  //   loader: defaultLoader
  // },
  // {
  //   path: "/bookmarker/settings",
  //   title: "BookMARKER Settings",
  //   loader: defaultLoader
  // },
  // {
  //   path: "/bookmarker/about",
  //   title: "About BookMARKER",
  //   loader: defaultLoader
  // },
]