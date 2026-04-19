import { AuthScreen } from "@/components/auth/auth-screen";
import { clientSignupAction } from "@/lib/auth-actions";

export default function SignupPage() {
  return <AuthScreen action={clientSignupAction} mode="signup" />;
}
