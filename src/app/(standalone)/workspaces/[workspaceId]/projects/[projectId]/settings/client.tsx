"use client"

import { PageError } from "@/components/PageError"
import { PageLoader } from "@/components/PageLoader"
import { useGetProject } from "@/features/projects/api/use-get-project"
import { UpdateProjectForm } from "@/features/projects/components/UpdateProjectForm"
import { useProjectId } from "@/features/projects/hooks/use-projectId"

export const ProjectIdSettingsClient = () => {

    const projectId = useProjectId()
    const { data : initialValues, isLoading } = useGetProject({ projectId })

    if(isLoading){
        return <PageLoader />
    }

    if(!initialValues){
        return <PageError message="Project not found" />
    }

    return(
        <div className="w-full lg:max-w-xl">
            <UpdateProjectForm initialValues={initialValues} />
        </div>
    )
}