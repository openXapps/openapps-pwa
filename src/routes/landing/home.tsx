import { useLoaderData } from "react-router"

import Disclaimer from "@/routes/landing/disclaimer"
import AppCard from "@/components/AppCard"

import useAppContext from "@/hooks/useAppContext"
import useRouteContext from "@/hooks/useRouteContext"

import type { TAppModules } from "@/data/modules"

export default function RootHome({routeId}: {routeId: number}) {
  const { appContext, createTcCookie } = useAppContext()
  const { setRouteId } = useRouteContext()
  const appModules = useLoaderData<TAppModules>()

  setRouteId(routeId)

  return (
    <>
      <div className="max-w-3xl flex flex-col gap-4 items-center mx-auto">
        {appModules.map((v) => {
          return v.isActive && (
            <AppCard
              key={v.id}
              app={v}
              cookieAccepted={appContext.appState.cookieAccepted}
            />)
        })}
      </div>
      <Disclaimer cookieAccepted={appContext.appState.cookieAccepted} createTcCookie={createTcCookie} />
    </>
  )
}

