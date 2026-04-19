import { AdminLoginScreen } from "@/components/admin-login-screen";
import { adminLoginAction } from "@/lib/auth-actions";

export default function AdminLoginPage() {
  return <AdminLoginScreen action={adminLoginAction} />;
}
