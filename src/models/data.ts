import type { User, Gift } from "./types";

export const currentUser: User = {
  name: "Nguyen Van A",
  phone: "+1 (555) 000-0000",
  points: 1240,
  email: "cameron.w@example.com",
  gender: "Female",
  dateOfBirth: "01/01/1990",
  rewardsCount: 12,
};

export const giftsList: Gift[] = [
  {
    id: 1,
    name: "Túi bí mật Nuvi",
    points: 50,
    image: "https://cf.shopee.vn/file/7b12f4769f2655343a447efc3b0aac0f",
    date: "30/4/2025",
    left: 1532,
  },
  {
    id: 2,
    name: "Hộp bút 3D siêu cấp",
    points: 140,
    image: "https://cf.shopee.vn/file/7b12f4769f2655343a447efc3b0aac0f",
    date: "30/4/2025",
    left: 1532,
  },
  {
    id: 3,
    name: "Máy game 400+",
    points: 2000,
    image: "https://cf.shopee.vn/file/7b12f4769f2655343a447efc3b0aac0f",
    date: "30/4/2025",
    left: 122,
  },
  {
    id: 4,
    name: "Balo thủ lĩnh sáng tạo",
    points: 20000,
    image: "https://cf.shopee.vn/file/7b12f4769f2655343a447efc3b0aac0f",
    date: "30/4/2025",
    left: 122,
  },
];
