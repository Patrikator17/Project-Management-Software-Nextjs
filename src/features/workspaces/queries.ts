"use server"

import { Query } from "node-appwrite"
import { DATABASEID, MEMBERSID, WORKSPACESID } from "@/config"
import { getMember } from "../members/utils"
import { Workspace } from "./types"
import { createSessionClient } from "@/lib/appwrite"

export const getWorkspaces = async() => {
    
    const { databases, account } = await createSessionClient()
    const user = await account.get()
    
    const members = await databases.listDocuments(
        DATABASEID,
        MEMBERSID,
        [Query.equal("userId", user.$id)]
        // user.$id is currently logged in user
    )
    
    if(members.total === 0){
        return { documents : [], total : 0 }
    }
    
    const workspaceIds = members.documents.map((member) => member.workspaceId)
    
    const workspaces = await databases.listDocuments(
        DATABASEID,
        WORKSPACESID,
        [
            Query.orderDesc("$createdAt"),
            Query.contains("$id", workspaceIds)
        ]
    )
    
    return workspaces

}

interface GetWorkspaceProps{
    workspaceId : string
}

export const getWorkspace = async({ workspaceId } : GetWorkspaceProps) => {
    
        
    const { databases, account } = await createSessionClient()
    const user = await account.get()

    const member = await getMember({
        databases,
        userId: user.$id,
        workspaceId
    })

    if(!member) throw new Error("Unauthorized")

    const workspace = await databases.getDocument<Workspace>(
    DATABASEID,
    WORKSPACESID,
    workspaceId
    )

    return workspace

    
}


interface GetWorkspaceInfoProps{
    workspaceId : string
}

export const getWorkspaceInfo = async({ workspaceId } : GetWorkspaceInfoProps) => {
    try{
        
        const { databases } = await createSessionClient()
        
        const workspace = await databases.getDocument<Workspace>(
        DATABASEID,
        WORKSPACESID,
        workspaceId
        )

        return {
            name : workspace.name
        }

    }catch{
        return null
    }
}