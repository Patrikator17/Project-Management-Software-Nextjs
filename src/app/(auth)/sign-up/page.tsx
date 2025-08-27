import { getCurrent } from "@/features/auth/queries"
import { SignupCard } from "@/features/auth/components/SignupCard"
import { redirect } from "next/navigation"

const SignUpPage = async() => {

    const user = await getCurrent()
    if(user) redirect ("/")

    return(
        <div>
            <SignupCard />
        </div>
    )
}

export default SignUpPage