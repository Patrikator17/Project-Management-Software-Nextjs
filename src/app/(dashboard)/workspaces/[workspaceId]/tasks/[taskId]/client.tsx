"use client"

import { PageError } from "@/components/PageError"
import { PageLoader } from "@/components/PageLoader"
import { TaskOverview } from "@/components/TaskOverview"
import { Separator } from "@/components/ui/separator"
import { useGetTask } from "@/features/tasks/api/use-get-task"
import { TaskBreadCrumbs } from "@/features/tasks/components/TaskBreadCrumbs"
import { TaskDesription } from "@/features/tasks/components/TaskDescription"
import { useTaskId } from "@/features/tasks/hooks/use-task-id"

export const TaskiIdClient = () => {

    const taskId = useTaskId()

    const { data, isLoading } = useGetTask({ taskId })
    
    if(isLoading){
        return <PageLoader />
    }

    if(!data){
        return <PageError message="Task not found" />
    }

    return(
        <div className=" flex flex-col">
            <TaskBreadCrumbs project={data.project} task={data} />
            <Separator className="my-6" />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <TaskOverview task={data} />
                <TaskDesription task={data} />
            </div>
        </div>
    )
}