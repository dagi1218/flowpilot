import {registerUser} from "@/app/actions/user";
export default function RegisterPage() {
        return (
     <form action={registerUser}>

    <input
    name="name"
    placeholder="Name"
    />

    <input
    name="email"
    type="email"
    />

    <input
    name="password"
    type="password"
    />

    <button>
    Register
    </button>

    </form> 

            
        );
    }