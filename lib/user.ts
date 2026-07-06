import { prisma } from "./prisma";
export async function getUsers() {
  return prisma.user.findMany();
}

type CreateUserInput={
    name:string,
    email:string,
    password:string
}

export async function createUser(data:CreateUserInput) {
    return prisma.user.create({
    data

})
}



