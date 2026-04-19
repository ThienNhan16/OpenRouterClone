import { AuthScreen } from "@/components/auth/auth-screen";
import { clientLoginAction } from "@/lib/auth-actions";

export default function LoginPage() {
  return <AuthScreen action={clientLoginAction} mode="login" />;
}
