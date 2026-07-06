import { prisma } from "./prisma";
import bcrypt from "bcrypt";

export async function getUsers() {
  return prisma.user.findMany();
}

type CreateUserInput={
    name:string,
    email:string,
    password:string
}

export async function createUser(data:CreateUserInput) {
    const hashedPassword = await bcrypt.hash(data.password, 10);
    const existingUser = await prisma.user.findUnique({
     where: {
     email: data.email,
  },
});

  if (existingUser) {
     return {
    success: false,
    message: "Email already exists.",
    };
  }

    const user=await prisma.user.create({
    data: {
        ...data,
        password: hashedPassword
    }

})

if (user){
  return {
  success: true,
  user,
};}

else{
return {
  success: false,
  message: "Email already exists.",
};
}
}



