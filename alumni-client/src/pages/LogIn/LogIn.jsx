import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useUserStore } from "../../store/useUserStore";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

function LogIn() {
  const [formData, setFormData] = React.useState({
    email: "",
    password: "",
  });
  const navigate = useNavigate();
  const { logIn, isUpdating, authError, clearAuthError } = useUserStore();

  React.useEffect(() => {
    clearAuthError();
  }, [clearAuthError]);

  const handleLogIn = async (e) => {
    e.preventDefault(); // prevent page refresh
    const success = await logIn(formData.email, formData.password);
    if (success) {
      navigate("/");
    }
  };

  return (
    <div className="min-h-full py-8 flex justify-center items-center">
      <Card className="w-[90%] max-w-md shadow-sm">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl">Welcome Back</CardTitle>
          <CardDescription>Sign in to your alumni account</CardDescription>
        </CardHeader>
        <CardContent>

        {authError && (
          <Alert variant="destructive" className="mb-4">
            <AlertDescription>{authError}</AlertDescription>
          </Alert>
        )}

        <form onSubmit={handleLogIn}>
          {/* Email Input */}
          <div className="mb-4">
            <Label htmlFor="email" className="mb-2">Email</Label>
            <Input
              type="email"
              id="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              required
            />
          </div>

          {/* Password Input */}
          <div className="mb-6">
            <Label htmlFor="password" className="mb-2">Password</Label>
            <Input
              type="password"
              id="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
              required
            />
          </div>

          <Button type="submit" disabled={isUpdating} className="w-full">
            {isUpdating && <Loader2 className="animate-spin" />}
            {isUpdating ? "Logging In..." : "Log In"}
          </Button>
        </form>
        </CardContent>
        <CardFooter className="justify-center">
        <p className="text-sm text-muted-foreground">
          Don&apos;t have an account?{" "}
          <Link
            to="/register"
            className="font-medium text-primary hover:underline">
            Register
          </Link>
        </p>
        </CardFooter>
      </Card>
    </div>
  );
}

export default LogIn;
