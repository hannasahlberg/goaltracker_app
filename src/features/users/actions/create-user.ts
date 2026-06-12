"use server";

import { prisma } from "@/lib/prisma";

export async function createUser(formData: FormData) {
  await prisma.user.create({
    data: {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
    },
  });
}