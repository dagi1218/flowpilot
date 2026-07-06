import { createUser, getUsers } from "@/lib/user";

export default async function TestPage() {
  
  const users = await getUsers();

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">Users</h1>

      {users.map((user) => (
        <div key={user.id}>
          {user.name} - {user.email}
        </div>
      ))}
    </main>
  );
}