import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import "./index.css"
import App from "./App.tsx"
import { ApolloProvider } from "@apollo/client/react"
import { apolloClient } from "./lib/graphql/apollo.ts"
import { TooltipProvider } from "./components/ui/tooltip.tsx"
import { Toaster } from "sonner"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ApolloProvider client={apolloClient}>
      <TooltipProvider>
        <Toaster />
        <App />
      </TooltipProvider>

    </ApolloProvider>
  </StrictMode>
)
