import type { LoaderFunctionArgs } from "react-router"
import { appModules, type TAppModules } from "@/data/modules"

/**
 * App module data loader
 */
export async function appModuleLoader(args: LoaderFunctionArgs): Promise<TAppModules> {
  const requestUrl = new URL(args.request.url)
  const routeId = requestUrl.pathname
  const paramsString = JSON.stringify(args.params)
  console.log(`App module loader for routeId: ${routeId} with params: ${paramsString}`)
  return Promise.resolve(appModules)
}