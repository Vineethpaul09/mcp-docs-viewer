import { type User, type AuthResponse } from "@/types";

// This is a simple mock authentication service
// In a real application, you'd implement actual authentication logic

// Mock user data
const mockUsers = [
  {
    id: "1",
    name: "Admin User",
    email: "admin@example.com",
    password: "password123", // In a real app, NEVER store plain text passwords
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=admin",
  },
  {
    id: "2",
    name: "Test User",
    email: "test@example.com",
    password: "password123",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=test",
  },
];

// Mock JWT token generation
const generateToken = (user: User): string => {
  return `mock-jwt-token-${user.id}-${Date.now()}`;
};

export const loginUser = async (
  email: string,
  password: string
): Promise<AuthResponse | null> => {
  // Simulate API request delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  const user = mockUsers.find(
    (u) => u.email === email && u.password === password
  );

  if (!user) {
    return null;
  }

  const { password: _, ...userWithoutPassword } = user;
  const token = generateToken(userWithoutPassword);

  return {
    user: userWithoutPassword,
    token,
  };
};

export const registerUser = async (
  name: string,
  email: string,
  password: string
): Promise<AuthResponse | null> => {
  // Simulate API request delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  // Check if user already exists
  if (mockUsers.some((u) => u.email === email)) {
    return null;
  }

  // In a real app, you'd create a user in your database
  const newUser = {
    id: `${mockUsers.length + 1}`,
    name,
    email,
    image: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`,
  };

  const token = generateToken(newUser);

  return {
    user: newUser,
    token,
  };
};

export const getCurrentUser = (): User | null => {
  // In a real app, you'd verify the JWT token and fetch user data
  // For this demo, we'll just check if there's a token in localStorage

  if (typeof window === "undefined") {
    return null;
  }

  const token = localStorage.getItem("auth-token");

  if (!token) {
    return null;
  }

  // Mock user based on token
  return {
    id: "1",
    name: "Admin User",
    email: "admin@example.com",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=admin",
  };
};
