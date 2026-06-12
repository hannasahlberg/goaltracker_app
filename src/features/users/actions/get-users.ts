import { prisma } from "../../../lib/prisma";

export const getUsers = async () => {
  return prisma.user.findMany({
    select: {
      name:true,
      email: true,
      id: true,
    },
  })
};

export const getUniqueUser = async (userId: number) => {
  return prisma.user.findUnique({
    where: {
      id: userId,
    },
    select: {
      name:true,
      email: true,
      id: true,
      imageUrl: true,
    },
  });
}