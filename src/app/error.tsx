"use client"

import { Button } from "@/components/ui/button"
import { AlertTriangle } from "lucide-react"
import Link from "next/link"

const ErrorPage = () => {
    return(
        <div className="h-screen gap-y-4 flex items-center justify-center flex-col">
            <AlertTriangle className="size-6" />
            <p className="text-sm">Something went wrong</p>

            <Button variant="secondary" size="sm">
                <Link href="/">
                    Back to Home
                </Link>
            </Button>
        </div>
    )
}

export default ErrorPage