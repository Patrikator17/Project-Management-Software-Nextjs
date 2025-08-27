"use client"

import { UserButton } from "@/features/auth/components/UserButton"
import { MobileSidebar } from "./Mobile-sidebar"
import { usePathname } from "next/navigation"

const pathNameMap = {
    "tasks" : {
        title : "My Tasks",
        description : "View all your tasks here"
    },
    "projects" : {
        title : "My Projects",
        description : "View all your projects here"
    },
}

const defaultMap = {
    title : "Home",
    description : "Monitor all your tasks and projects here"
}

export const Navbar = () => {

    const pathName = usePathname()
    // const pathNameParts = pathName.split("/")
    
    let pathNameKey: keyof typeof pathNameMap | undefined

    if (pathName.includes("tasks")) pathNameKey = "tasks"
    else if (pathName.includes("projects")) pathNameKey = "projects"


    const { title, description } =pathNameKey ? pathNameMap[pathNameKey] : defaultMap

    return(
        <nav className="pt-4 px-6 flex items-center justify-between">
            <div className="flex-col hidden lg:flex">
                <h1 className="text-2xl font-semibold">{title}</h1>
                <p className="text-muted-foreground">{description}</p>
            </div>
            <MobileSidebar />
            <UserButton />
        </nav>
    )
}