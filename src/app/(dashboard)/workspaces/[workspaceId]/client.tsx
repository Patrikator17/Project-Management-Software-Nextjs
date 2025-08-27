"use client"

import { Analytics } from "@/components/Analytics"
import { PageError } from "@/components/PageError"
import { PageLoader } from "@/components/PageLoader"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { useGetMembers } from "@/features/members/api/use-get-members"
import { useGetProjects } from "@/features/projects/api/use-get-projects"
import { useCreateProjectModal } from "@/features/projects/hooks/use-create-project-modal"
import { useGetTasks } from "@/features/tasks/api/use-get-tasks"
import { useCreateTaskModal } from "@/features/tasks/hooks/use-create-task-modal"
import { Task } from "@/features/tasks/types"
import { useGetWorkspaceAnalytics } from "@/features/workspaces/api/use-get-workspace-analytics"
import { useWorkspaceId } from "@/features/workspaces/hooks/use-workspaceId"
import { PlusIcon, CalendarIcon, SettingsIcon } from "lucide-react"
import { formatDistanceToNow } from "date-fns"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import { Project } from "@/features/projects/types"
import { ProjectAvatar } from "@/features/projects/components/ProjectAvatar"
import { Member } from "@/features/members/types"
import { MemberAvatar } from "@/features/members/components/MemberAvatar"


export const WorkspaceIdClient = () => {

    const workspaceId = useWorkspaceId()

    const { data : analytics, isLoading : isLoadingAnalytics } = useGetWorkspaceAnalytics({ workspaceId })
    const { data : tasks, isLoading : isLoadingTasks } = useGetTasks({ workspaceId })
    const { data : projects, isLoading : isLoadingProjects } = useGetProjects({ workspaceId })
    const { data : members, isLoading : isLoadingMembers } = useGetMembers({ workspaceId })


    const isLoading = isLoadingAnalytics || isLoadingMembers || isLoadingProjects || isLoadingTasks

    if(isLoading) return <PageLoader />

    if(!analytics || !tasks || !projects || !members){
        return <PageError message="Failed to load workspace data" />
    }

    return(
        <div className="h-full flex flex-col space-y-4">
            <Analytics
                data={analytics} 
            />
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                <TaskList tasks={tasks.documents} total={tasks.total} />
                <ProjectList data={projects.documents} total={projects.total} />
                <MembersList data={members.documents} total={members.total} />
            </div>
        </div>
    )
}

interface TaskListProps{
    tasks : Task[]
    total : number
}

interface ProjectListProps{
    data : Project[]
    total : number
}

export const TaskList = ({ tasks, total } : TaskListProps) => {

    const { open : createTask} = useCreateTaskModal()
    const workspaceId = useWorkspaceId()

    return(
        <div className="flex flex-col gap-y-4">
            <div className="bg-muted rounded-lg p-4">
                <div className="flex items-center justify-between">
                    <p className="text-lg font-semibold">Tasks ({total})</p>
                    <Button variant="muted" size="icon" onClick={createTask}>
                        <PlusIcon className="size-4 text-neutral-400" />
                    </Button>
                </div>

                <Separator className="my-4" />
                
                {/* <ul className="flex flex-col gap-y-4">
                    {tasks.map((task) => (
                        <li key={task.$id}>
                            <Link href={`/workspaces/${workspaceId}/tasks/${task.$id}`}>
                                <Card className="shadow-none rounded-lg hover:op75 transition">
                                    <CardContent className="p-4">
                                        <p className="text-lg font-medium truncate">{task.name}</p>
                                        <div className="flex items-center gap-x-2">
                                            <p>{task.project?.name}</p>
                                            <div className="size-1 rounded-full bg-stone-300" />
                                            <div className="text-sm text-muted-foreground flex items-center">
                                                <CalendarIcon className="size-3 mr-1" />
                                                <span className="truncate">
                                                    {formatDistanceToNow(new Date(task.dueDate))}
                                                </span>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </Link>
                        </li>
                    ))}

                    <li className="text-sm text-muted-foreground text-center first-of-type:block">
                        No Tasks Found
                    </li>
                </ul> */}

                <ul className="flex flex-col gap-y-4">
                    {tasks.length > 0 ? (
                        tasks.map((task) => (
                        <li key={task.$id}>
                            <Link href={`/workspaces/${workspaceId}/tasks/${task.$id}`}>
                            <Card className="shadow-none rounded-lg hover:op75 transition">
                                <CardContent className="p-4">
                                <p className="text-lg font-medium truncate">{task.name}</p>
                                <div className="flex items-center gap-x-2">
                                    <p>{task.project?.name}</p>
                                    <div className="size-1 rounded-full bg-stone-300" />
                                    <div className="text-sm text-muted-foreground flex items-center">
                                    <CalendarIcon className="size-3 mr-1" />
                                    <span className="truncate">
                                        {formatDistanceToNow(new Date(task.dueDate))}
                                    </span>
                                    </div>
                                </div>
                                </CardContent>
                            </Card>
                            </Link>
                        </li>
                        ))
                    ) : (
                        <li className="text-sm text-muted-foreground text-center">
                        No Tasks Found
                        </li>
                    )}
                </ul>


                <Button variant="muted" className="mt-4 w-full" asChild>
                    <Link href={`/workspaces/${workspaceId}/tasks`}>
                        Show All
                    </Link>
                </Button>

            </div>
        </div>
    )
}

export const ProjectList = ({ data, total } : ProjectListProps) => {

    const { open : createProject} = useCreateProjectModal()
    const workspaceId = useWorkspaceId()

    return(
        <div className="flex flex-col gap-y-4">
            <div className="bg-white border rounded-lg p-4">
                <div className="flex items-center justify-between">
                    <p className="text-lg font-semibold">Projects ({total})</p>
                    <Button variant="secondary" size="icon" onClick={createProject}>
                        <PlusIcon className="size-4 text-neutral-400" />
                    </Button>
                </div>

                <Separator className="my-4" />
                
                {/* <ul className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {data.map((project) => (
                        <li key={project.$id}>
                            <Link href={`/workspaces/${workspaceId}/projects/${project.$id}`}>
                                <Card className="shadow-none rounded-lg hover:op75 transition">
                                    <CardContent className="p-4 flex items-center gap-x-2.5">
                                        <ProjectAvatar
                                            name={project.name}
                                            image={project.imageUrl}
                                            className="size-12"
                                            fallbackClassname="text-lg" 
                                        />
                                        <p className="text-lg font-medium truncate">{project.name}</p>
                                    </CardContent>
                                </Card>
                            </Link>
                        </li>
                    ))}

                    <li className="text-sm text-muted-foreground text-center first-of-type:block">
                        No Projects Found
                    </li>
                </ul> */}
                
                <ul className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {data.length > 0 ? (
                        data.map((project) => (
                        <li key={project.$id}>
                            <Link href={`/workspaces/${workspaceId}/projects/${project.$id}`}>
                            <Card className="shadow-none rounded-lg hover:op75 transition">
                                <CardContent className="p-4 flex items-center gap-x-2.5">
                                <ProjectAvatar
                                    name={project.name}
                                    image={project.imageUrl}
                                    className="size-12"
                                    fallbackClassname="text-lg" 
                                />
                                <p className="text-lg font-medium truncate">{project.name}</p>
                                </CardContent>
                            </Card>
                            </Link>
                        </li>
                        ))
                    ) : (
                        <li className="text-sm text-muted-foreground text-center">
                        No Projects Found
                        </li>
                    )}
                </ul>


            </div>
        </div>
    )
}


interface MembersListProps{
    data : Member[]
    total : number
}


export const MembersList = ({ data, total } : MembersListProps) => {

    const workspaceId = useWorkspaceId()



    return(
        <div className="flex flex-col gap-y-4">
            <div className="bg-white border rounded-lg p-4">
                <div className="flex items-center justify-between">
                    <p className="text-lg font-semibold">Members ({total})</p>
                    <Button asChild variant="secondary" size="icon">
                        <Link href={`/workspaces/${workspaceId}/members`}>
                            <SettingsIcon className="size-4 text-neutral-400" />
                        </Link>
                    </Button>
                </div>

                <Separator className="my-4" />
                
                <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {data.length > 0 ? (
                        data.map((member) => (
                        <li key={member.$id}>
                            <Card className="shadow-none rounded-lg overflow-hidden">
                                <CardContent className="p-3 flex flex-col items-center gap-x-2">
                                <MemberAvatar
                                    className="size-12"
                                    name={member.name}
                                />
                                <div className="flex flex-col items-center overflow-hidden">
                                    <p className="text-lg font-medium line-clamp-1">{member.name}</p>
                                    <p className="text-sm text-muted-foreground line-clamp-1">{member.email}</p>
                                </div>
                                </CardContent>
                            </Card>
                        </li>
                        ))
                    ) : (
                        <li className="text-sm text-muted-foreground text-center">
                        No Members Found
                        </li>
                    )}
                </ul>


            </div>
        </div>
    )
}