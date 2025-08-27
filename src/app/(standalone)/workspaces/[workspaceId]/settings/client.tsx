"use client"

import { PageError } from "@/components/PageError"
import { PageLoader } from "@/components/PageLoader"
import { UpdateWorkspaceForm } from "@/features/workspaces/components/UpdateWorkspaceForm"
import { useWorkspaceId } from "@/features/workspaces/hooks/use-workspaceId"
import { useGetWorkspace } from "@/features/workspaces/api/use-get-workspace"

export const WorkspaceIdSettingsClient = () => {

    const workspaceId = useWorkspaceId()
    const { data : initialValues, isLoading } = useGetWorkspace({ workspaceId })

    if(isLoading){
        return <PageLoader />
    }

    if(!initialValues){
        return <PageError message="Project not found" />
    }

    return(
        <div className="w-full lg:max-w-xl">
            <UpdateWorkspaceForm initialValues={initialValues} />
        </div>
    )
}