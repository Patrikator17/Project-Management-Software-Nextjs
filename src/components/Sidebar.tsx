import Image from "next/image"
import Link from "next/link"
import { Separator } from "./ui/separator"
import { Navigation } from "./Navigation"
import { WorkspaceSwitcher } from "./WorkspaceSwitcher"
import { Projects } from "./Projects"

export const Sidebar = () => {
    const nextLogoStyles = {width : "50", height: "39"}

  return (
    <aside className="h-full bg-neutral-100 p-4 w-full">
        <Link href="/">
            <Image src="/logo.svg" alt="logo" height={39} width={50} style={nextLogoStyles} priority/>
        </Link>
        <Separator className="my-4"/>
        <WorkspaceSwitcher />
        <Separator className="my-4"/>
        <Navigation />
        <Separator className="my-4"/>
        <Projects />
    </aside>
  )
}
