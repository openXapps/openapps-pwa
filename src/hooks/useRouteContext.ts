import { useContext } from "react"
import { RouteProviderContext } from "@/context/RouteProvider"
import { routes } from "@/data/routes"

export default function useRouteContext() {
  const routeContext = useContext(RouteProviderContext)

  if (routeContext === undefined) {
    throw new Error("useRouteContext must be used within a RouteProvider")
  }

  /**
   * Function to set routerContext to specified route
   * @param routeId The router path id
   */
  function setRouteId(routeId: number): void {
    routeContext.routeDispatch({ type: "SET_ROUTE_ID", payload: routeId })
  }

  // function getTitle(path: string): string {
  function getTitle(routeId: number): string {
    // return routes.find(v => v.path === path)?.title || ""
    return routes[routeId].title || "No Title Found"
  }

  return {
    routeContext: routeContext,
    setRouteId: setRouteId,
    getTitle: getTitle
  }
}