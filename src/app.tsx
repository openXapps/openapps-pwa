import Router from "@/routes/router/router"

import { ThemeProvider } from "@/context/ThemeProvider"
import { AuthProvider } from "@/context/AuthProvider"
import { FirestoreProvider } from "@/context/FirestoreProvider"
import { AppProvider } from "@/context/AppProvider"

export default function App() {
  return (
    <ThemeProvider defaultTheme="system" storageKey="openapps-theme">
      <FirestoreProvider>
        <AuthProvider>
          <AppProvider>
            <Router />
          </AppProvider>
        </AuthProvider>
      </FirestoreProvider>
    </ThemeProvider>
  )
}

