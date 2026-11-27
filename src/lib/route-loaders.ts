import type { LoaderFunctionArgs } from "react-router"
import { appModules, type TAppModules } from "@/data/modules"

/**
 * Default loader function for routes that do not have a specific loader defined.
 * @param request - The request object from the loader function arguments.
 * @param params - The route parameters from the loader function arguments.
 * @returns A promise resolving to the loaded data.
 */
export async function defaultLoader<T>(args: LoaderFunctionArgs): Promise<T> {
  const requestUrl = new URL(args.request.url)
  const path = requestUrl.pathname
  const paramsString = JSON.stringify(args.params)
  console.log(`Default loader for path: ${path} with params: ${paramsString}`)
  return Promise.resolve([{ data: {} }] as T)
}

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

