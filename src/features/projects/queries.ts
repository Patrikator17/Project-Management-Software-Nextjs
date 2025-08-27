import { createSessionClient } from "@/lib/appwrite"
import { getMember } from "../members/utils"
import { DATABASEID, PROJECTSID } from "@/config"
import { Project } from "./types"

interface GetProjectProps{
    projectId : string
}

export const getProject = async({ projectId } : GetProjectProps) => {
        
    const { databases, account } = await createSessionClient()
    const user = await account.get()

    const project = await databases.getDocument<Project>(
        DATABASEID,
        PROJECTSID,
        projectId
    )

    const member = await getMember({
        databases,
        userId: user.$id,
        workspaceId: project.workspaceId
    })

    if(!member) throw new Error("Unauthorized")


    return project

    
}
