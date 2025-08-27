import { getCurrent } from "@/features/auth/queries"
import { redirect } from "next/navigation"
import { TaskiIdClient } from "./client"

const TaskIdPage = async() => {

    const user = await getCurrent()
    if(!user) redirect("/-sign-in")

  return (
    <TaskiIdClient />
  )
}
export default TaskIdPage