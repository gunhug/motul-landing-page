export interface User {
  name: string;
  phone: string;
  points: number;
  email: string;
  gender: "Male" | "Female" | "Other";
  dateOfBirth: string;
  rewardsCount: number;
}

export interface Gift {
  id: number;
  name: string;
  points: number;
  image: string;
  date: string;
  left?: number;
}
