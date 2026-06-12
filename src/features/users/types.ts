export type User = {
    id: number;
    name: string;
    email: string;
    imageUrl?: string | null;
  };

  export type CreateUserData = {
    name: string;
    email: string;
  }