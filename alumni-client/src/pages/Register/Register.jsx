import React, { useState } from "react";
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

function Register() {
  const { register, isUpdating, authError, clearAuthError } = useUserStore();

  React.useEffect(() => {
    clearAuthError();
  }, [clearAuthError]);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { name, email, password, confirmPassword } = formData;

    const res = await register(name, email, password, confirmPassword);
    if (res) {
      navigate("/");
    }
  };

  return (
    <div className="min-h-full py-8 flex justify-center items-center">
      <Card className="w-[90%] max-w-lg shadow-sm">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl">Register</CardTitle>
          <CardDescription>Create your alumni account</CardDescription>
        </CardHeader>
        <CardContent>

        {authError && (
          <Alert variant="destructive" className="mb-4">
            <AlertDescription>{authError}</AlertDescription>
          </Alert>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name */}
          <div>
            <Label htmlFor="name" className="mb-2">Name</Label>
            <Input
              id="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Your full name"
              autoComplete="name"

            />
          </div>

          {/* Email */}
          <div>
            <Label htmlFor="email" className="mb-2">Email</Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="you@example.com"
              autoComplete="email"

            />
          </div>

          {/* Password */}
          <div>
            <Label htmlFor="password" className="mb-2">Password</Label>
            <Input
              id="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              required
              placeholder="Enter your password"
              autoComplete="new-password"

            />
          </div>

          {/* Confirm Password */}
          <div>
            <Label htmlFor="confirmPassword" className="mb-2">Confirm Password</Label>
            <Input
              id="confirmPassword"
              type="password"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
              placeholder="Confirm your password"
              autoComplete="new-password"

            />
          </div>

          <Button type="submit" disabled={isUpdating} className="w-full">
            {isUpdating && <Loader2 className="animate-spin" />}
            {isUpdating ? "Registering..." : "Register"}
          </Button>
        </form>
        </CardContent>
        <CardFooter className="justify-center">
        <p className="text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-medium text-primary hover:underline">
            Log In
          </Link>
        </p>
        </CardFooter>
      </Card>
    </div>
  );
}

export default Register;
