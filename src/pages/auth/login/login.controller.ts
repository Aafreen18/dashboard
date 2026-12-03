import type { LoginFormValues } from "@/validation";
import type { LoginResponse } from "@/types";
import { AuthService } from "@/services";

export class LoginController {
  private static authService = AuthService.getInstance();

  static async login(credentials: LoginFormValues): Promise<LoginResponse> {
    return this.authService.login(credentials);
  }

  /**
   * @deprecated Use useLogout hook instead for proper logout handling
   */
  static logout(): void {
    this.authService.logout();
  }

  static isAuthenticated(): boolean {
    return this.authService.isAuthenticated();
  }

  static getCurrentUser() {
    return this.authService.getCurrentUser();
  }

  static getToken(): string | null {
    return this.authService.getToken();
  }

  static isSessionExpired(): boolean {
    return this.authService.isSessionExpired();
  }

  static refreshSession(): void {
    this.authService.refreshSession();
  }
}


