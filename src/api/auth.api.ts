export interface LoginPayload {
  username: string;
  password: string;
}

export interface AuthUser {
  id?: number;
  fullName?: string;
  username?: string;
  role?: string;
}

export const AuthAPI = {
  async login(payload: LoginPayload): Promise<{ token: string }> {

    console.log("Mock login payload:", payload);
    return Promise.resolve({ token: "dummy-token" });
  },

  async me(): Promise<AuthUser> {
    // TODO: gọi API /auth/me thật
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      return JSON.parse(storedUser);
    }

    // mock data nếu chưa có backend
    return Promise.resolve({
      id: 1,
      fullName: "Admin Skytech",
      username: "admin",
      role: "Admin",
    });
  },
};