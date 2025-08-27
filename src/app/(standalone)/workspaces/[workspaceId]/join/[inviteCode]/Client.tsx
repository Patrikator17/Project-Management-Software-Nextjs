"use client"

import { PageError } from "@/components/PageError"
import { PageLoader } from "@/components/PageLoader"
import { useGetWorkspaceInfo } from "@/features/workspaces/api/use-get-workspace-info"
import { JoinWorkspaceForm } from "@/features/workspaces/components/JoinWorkspaceForm"
import { useWorkspaceId } from "@/features/workspaces/hooks/use-workspaceId"

export const WorkspaceIdJoinClient = () => {

    const workspaceId = useWorkspaceId()

    const { data : initialValues, isLoading } = useGetWorkspaceInfo({ workspaceId })

    if(isLoading){
        return <PageLoader />
    }

    if(!initialValues){
        return <PageError message="Project Not Found" />
    }

    return(
        <div className="w-full lg:max-w-xl">
            <JoinWorkspaceForm initialValues={initialValues} />
        </div>
    )
}