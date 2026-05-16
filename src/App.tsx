import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { AuthProvider } from "./context/AuthContext";
import { ProtectedRoute } from "./routes/ProtectedRoute";
import { SearchPage } from "./pages/client/SearchPage";
import { PersonDetailsPage } from "./pages/client/PersonDetailsPage";
import { LoginPage } from "./pages/admin/LoginPage";
import { PeopleAdminPage } from "./pages/admin/PeopleAdminPage";
import { PersonFormPage } from "./pages/admin/PersonFormPage";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<SearchPage />} />
            <Route path="/people/:id" element={<PersonDetailsPage />} />
            <Route path="/admin/login" element={<LoginPage />} />
            <Route
              path="/admin/people"
              element={
                <ProtectedRoute>
                  <PeopleAdminPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/people/new"
              element={
                <ProtectedRoute>
                  <PersonFormPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/people/:id/edit"
              element={
                <ProtectedRoute>
                  <PersonFormPage />
                </ProtectedRoute>
              }
            />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
