import { Navigate, Route, Routes } from "react-router-dom";
import { ConfirmDialog } from "primereact/confirmdialog";
import { Notifications } from "./core/error/components/Notifications";
import { UserForm } from "./features/identity/users/pages/user-form/UserForm";
import { UserList } from "./features/identity/users/pages/user-list/UserList";
import { RoleForm } from "./features/identity/roles/pages/role-form/RoleForm";
import { RoleList } from "./features/identity/roles/pages/role-list/RoleList";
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
          <Route path="roles" element={<RoleList />} />
          <Route path="roles/create" element={<RoleForm />} />
          <Route path="*" element={<Navigate to="/users" replace />} />
        </Route>
      </Routes>
    </>
  );
}
