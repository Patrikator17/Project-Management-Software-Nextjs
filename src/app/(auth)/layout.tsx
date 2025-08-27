"use client"

import { Button } from "@/components/ui/button"
import Image from "next/image"
import { usePathname } from "next/navigation"
import Link from "next/link"

interface SignInLayoutProps{
    children : React.ReactNode
}

const SigninLayout = ({ children } : SignInLayoutProps) => {
    const nextLogoStyles = {width : "50", height: "39"}
    const pathname = usePathname()
    return(
        <main className="bg-neutral-100 min-h-screen">
            <div className="mx-auto max-w-screen-2xl">
                <nav className="flex justify-between items-center">
                    <Image src="/logo.svg" alt="logo" height={39} width={50} style={nextLogoStyles} priority/>
                    <Button asChild variant="secondary">
                        <Link href={pathname === "/sign-in" ? "/sign-up" : "/sign-in"}>
                            {pathname === "/sign-in" ? "Signup" : "Login" }
                        </Link>
                    </Button>
                </nav>
                <div className="flex flex-col items-center justify-center pt-4 md:pt-14">
                    {children}
                </div>
            </div>
        </main>
    )
}

export default SigninLayout