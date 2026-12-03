import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch } from "@/redux/hooks";
import { loginUser } from "@/redux/slices";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { PAGE_TEXTS } from "@/constants";

const DevLogin = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const [email, setEmail] = useState(import.meta.env.VITE_DEV_EMAIL || PAGE_TEXTS.DEV_LOGIN.DEFAULT_EMAIL);
  const [password, setPassword] = useState(import.meta.env.VITE_DEV_PASSWORD || PAGE_TEXTS.DEV_LOGIN.DEFAULT_PASSWORD);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error("Please enter both email and password");
      return;
    }

    try {
      setIsLoading(true);
      const result = await dispatch(loginUser({ email, password }));

      if (loginUser.fulfilled.match(result)) {
        const response = result.payload;
        if (response.success) {
          navigate("/admin/dashboard");
          toast.success(response.message || "Login successful!");
        } else {
          toast.error(response.message || "Login failed");
        }
      }
    } catch (error) {
      console.error("Login error:", error);
      toast.error("Login failed");
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickLogin = () => {
    const devEmail = import.meta.env.VITE_DEV_EMAIL || "admin@test.com";
    const devPassword = import.meta.env.VITE_DEV_PASSWORD || "admin123";
    setEmail(devEmail);
    setPassword(devPassword);
  };

  return (
    <div className="flex items-center justify-center h-screen w-full">
      <div className="flex flex-col gap-6 w-full max-w-md">
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-xl">Development Login</CardTitle>
            <CardDescription>
              Use the credentials from your .env file
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter email"
                  disabled={isLoading}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  disabled={isLoading}
                />
              </div>
              <Button
                type="submit"
                className="w-full"
                disabled={isLoading}
              >
                {isLoading ? "Logging in..." : "Login"}
              </Button>
            </form>

            <div className="mt-4">
              <Button
                onClick={handleQuickLogin}
                variant="outline"
                className="w-full"
                disabled={isLoading}
              >
                {PAGE_TEXTS.DEV_LOGIN.USE_ENV_CREDENTIALS}
              </Button>
            </div>

            <div className="mt-6 p-3 bg-muted rounded-md">
              <p className="text-sm text-muted-foreground text-center">
                {PAGE_TEXTS.DEV_LOGIN.DEV_MODE_ENABLED}
              </p>
              <div className="mt-2 text-xs text-muted-foreground">
                <p><strong>{PAGE_TEXTS.DEV_LOGIN.EMAIL_LABEL}</strong> {import.meta.env.VITE_DEV_EMAIL || PAGE_TEXTS.DEV_LOGIN.DEFAULT_EMAIL}</p>
                <p><strong>{PAGE_TEXTS.DEV_LOGIN.PASSWORD_LABEL}</strong> {import.meta.env.VITE_DEV_PASSWORD || PAGE_TEXTS.DEV_LOGIN.DEFAULT_PASSWORD}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DevLogin;
