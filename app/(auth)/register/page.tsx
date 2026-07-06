import { registerUser } from "@/app/actions/user";


export default function RegisterPage() {
  return (
    <main className="flex min-h-screen items-center justify-center">
      <form
        action={registerUser}
        className="flex w-full max-w-md flex-col gap-4 rounded-lg border p-6"
      >
        <h1 className="text-2xl font-bold">
          Create your account
        </h1>

        <input
          name="name"
          placeholder="Name"
          className="rounded border p-2"
        />

        <input
          name="email"
          type="email"
          placeholder="Email"
          className="rounded border p-2"
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          className="rounded border p-2"
        />

        <button
          className="rounded bg-black p-2 text-white"
        >
          Register
        </button>
      </form>
    </main>
  );
}