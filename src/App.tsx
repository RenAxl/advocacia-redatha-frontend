import { Navigate, Route, Routes } from "react-router-dom";
import { ConfirmDialog } from "primereact/confirmdialog";
import { Notifications } from "./core/error/components/Notifications";
import { UserForm } from "./features/identity/users/pages/user-form/UserForm";
import { UserList } from "./features/identity/users/pages/user-list/UserList";
import { MainLayout } from "./shell/main/MainLayout";

export default function App() {
  return (
    <>
      <Notifications />
      <ConfirmDialog header="Confirmação" acceptLabel="Sim" rejectLabel="Não" />
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<Navigate to="/users" replace />} />
          <Route path="users" element={<UserList />} />
          <Route path="users/create" element={<UserForm />} />
          <Route path="users/:userId/edit" element={<UserForm />} />
          <Route path="*" element={<Navigate to="/users" replace />} />
        </Route>
      </Routes>
    </>
  );
}
