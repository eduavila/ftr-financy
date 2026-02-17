import { Login } from "./pages/Auth/Login"
import { Signup } from "./pages/Auth/Signup"
import { useAuthStore } from "./stores/auth"
import { Route, Switch, useLocation } from "wouter"
import NotFound from "./pages/NotFound"
import DashboardPage from "./pages/Dashboard"
import TransactionPage from "./pages/Transaction"
import CategoryPage from "./pages/Category"
import ProfilePage from "./pages/Profile"

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const [, setLocation] = useLocation();

  const { isAuthenticated } = useAuthStore()

  if (!isAuthenticated) {
    setLocation("/login"); // replace automático
    return null;
  }

  return children;
}

function PublicRoute({ children }: { children: React.ReactNode }) {
  const [, setLocation] = useLocation();

  const { isAuthenticated } = useAuthStore()

  if (isAuthenticated) {
    setLocation("/"); // replace automático
    return null;
  }

  return children;
}

function App() {
  return (

    <Switch>
      <Route path="/" component={() => <ProtectedRoute><DashboardPage /></ProtectedRoute>} />
      <Route path="/login" component={() => <PublicRoute><Login /></PublicRoute>} />
      <Route path="/register" component={() => <PublicRoute><Signup /></PublicRoute>} />
      <Route path="/transactions" component={() => <ProtectedRoute><TransactionPage /></ProtectedRoute>} />
      <Route path="/categories" component={() => <ProtectedRoute><CategoryPage /></ProtectedRoute>} />
      <Route path="/profile" component={() => <ProtectedRoute><ProfilePage /></ProtectedRoute>} />
      <Route path="/404" component={NotFound} />

      <Route component={NotFound} />
    </Switch>

  )
}

export default App
