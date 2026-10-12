import type { LoaderFunctionArgs } from "react-router"

/**
 * Route item type
 */
export type TRoute = {
  path: string
  title: string
  loader?: ({ params }: LoaderFunctionArgs) => Promise<{} | null>
}
