export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  password: string; // v mock shrambi; v pravem backendu se nikoli ne shranjuje na frontendu
}

export interface AuthResult {
  success: boolean;
  message?: string;
  user?: Omit<User, 'password'>;
  token?: string;
}