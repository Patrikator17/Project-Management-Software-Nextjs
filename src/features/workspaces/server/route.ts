// import { zValidator } from "@hono/zod-validator";
// import { Hono } from "hono";
// import { createWorkspaceSchema } from "../schemas";
// import { sessionMiddleware } from "@/lib/session-middleware";
// import { DATABASEID, IMAGESBUCKETID, WORKSPACESID } from "@/config";
// import { ID } from "node-appwrite";

// const app = new Hono()
//     .post(
//         "/",
//         zValidator("json", createWorkspaceSchema),
//         sessionMiddleware,
//         async (c) => {
//             const databases = c.get("databases")
//             const storage = c.get("storage")
//             const user = c.get("user")

//             const { name, image } = c.req.valid("json")

//             let uploadedImageUrl : string | undefined

//             if(image instanceof File){
//                 const file = await storage.createFile(
//                     IMAGESBUCKETID,
//                     ID.unique(),
//                     image
//                 )
//             }

//             const workspace = await databases.createDocument(
//                 DATABASEID,
//                 WORKSPACESID,
//                 ID.unique(),
//                 {
//                     name,
//                     userid : user.$id
//                 },
//             )

//             return c.json({data : workspace})
//         }
//     )
// export default app


// import { zValidator } from "@hono/zod-validator";
// import { Hono } from "hono";
// import { createWorkspaceSchema } from "../schemas";
// import { sessionMiddleware } from "@/lib/session-middleware";
// import { DATABASEID, IMAGESBUCKETID, WORKSPACESID } from "@/config";
// import { ID } from "node-appwrite";

// const app = new Hono()
//     .post(
//         "/",
//         zValidator("form", createWorkspaceSchema),
//         sessionMiddleware,
//         async (c) => {
//             const databases = c.get("databases")
//             const storage = c.get("storage")
//             const user = c.get("user")

//             const { name, image } = c.req.valid("form")

//             let uploadedImageUrl : string | undefined

//             if(image instanceof File){
//                 const file = await storage.createFile(
//                     IMAGESBUCKETID,
//                     ID.unique(),
//                     image
//                 )

//                 const arrayBuffer = await storage.getFilePreview(
//                     IMAGESBUCKETID,
//                     file.$id
//                 )

//                 uploadedImageUrl = `data:image/png;base64,${Buffer.from(arrayBuffer).toString("base64")}`
//             }



//             const workspace = await databases.createDocument(
//                 DATABASEID,
//                 WORKSPACESID,
//                 ID.unique(),
//                 {
//                     name,
//                     userid : user.$id,
//                     imageUrl : uploadedImageUrl
//                 },
//             )

//             return c.json({data : workspace})
//         }
//     )
// export default app

import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import { createWorkspaceSchema, updateWorkspaceSchema } from "../schemas";
import { sessionMiddleware } from "@/lib/session-middleware";
import { DATABASEID, IMAGESBUCKETID, MEMBERSID, TASKSID, WORKSPACESID } from "@/config";
import { ID, Query } from "node-appwrite";
import { MemberRole } from "@/features/members/types";
import { generateInviteCode } from "@/lib/utils";
import { getMember } from "@/features/members/utils";
import { z } from "zod";
import { Workspace } from "../types";
import { endOfMonth, startOfMonth, subMonths } from "date-fns";
import { TaskStatus } from "@/features/tasks/types";

const app = new Hono()

  .get(
    "/:workspaceId/info",
    sessionMiddleware,
    async (c) => {
      // const user = c.get("user")
      const databases = c.get("databases")
      const { workspaceId } = c.req.param()

      const workspace = await databases.getDocument<Workspace>(
        DATABASEID,
        WORKSPACESID,
        workspaceId
      )

      return c.json({ data : { $id : workspace.$id, name : workspace.name, imageUrl : workspace.imageUrl } })
    }
  )
  .get(
    "/:workspaceId",
    sessionMiddleware,
    async (c) => {
      const user = c.get("user")
      const databases = c.get("databases")
      const { workspaceId } = c.req.param()

      const member = await getMember({
        databases,
        workspaceId,
        userId : user.$id
      })

      if(!member){
        return c.json({ error : "Unauthorized" },401)
      }

      const workspace = await databases.getDocument<Workspace>(
        DATABASEID,
        WORKSPACESID,
        workspaceId
      )

      return c.json({ data : workspace })
    }
  )
  .get("/", sessionMiddleware, async(c) => {
    const user = c.get("user")
    const databases = c.get("databases")
    
    const members = await databases.listDocuments(
      DATABASEID,
      MEMBERSID,
      [Query.equal("userId", user.$id)]
      // user.$id is currently logged in user
    )

    if(members.total === 0){
      return c.json({data : { documents : [], total : 0 } })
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

    return c.json({data : workspaces})
  })
  .post(
    "/",
    zValidator("form", createWorkspaceSchema),
    sessionMiddleware,
    async (c) => {
      const databases = c.get("databases");
      const storage = c.get("storage");
      const user = c.get("user");

      const { name, image } = c.req.valid("form");

      let uploadedImageUrl: string | undefined;

      if (image instanceof File) {
        const file = await storage.createFile(
          IMAGESBUCKETID,
          ID.unique(),
          image
        );
        uploadedImageUrl = file?.$id; // or public URL based on how Appwrite serves it
      }

      const workspace = await databases.createDocument(
        DATABASEID,
        WORKSPACESID,
        ID.unique(),
        {
          name,
          userId: user.$id,
          imageUrl: uploadedImageUrl,
          inviteCode : generateInviteCode(10)
        }
      );

      await databases.createDocument(
        DATABASEID,
        MEMBERSID,
        ID.unique(),
        {
          userId : user.$id,
          workspaceId : workspace.$id,
          role: MemberRole.ADMIN
        }
      )

      return c.json({ data: workspace });
    }
  )
  .patch(
    "/:workspaceId",
    sessionMiddleware,
    zValidator("form", updateWorkspaceSchema),
    async (c) => {
      const databases = c.get("databases")
      const storage = c.get("storage")
      const user = c.get("user")

      const { workspaceId } = c.req.param()
      const { name, image } = c.req.valid("form")

      // verify if member 

      const member = await getMember({
        databases,
        workspaceId,
        userId: user.$id
      })

      if(!member || member.role !== MemberRole.ADMIN){
        return c.json({error : "Unauthorized"}, 401)
      }

      let uploadedImageUrl: string | undefined;
      if (image instanceof File) {
        const file = await storage.createFile(
          IMAGESBUCKETID,
          ID.unique(),
          image
        );
        uploadedImageUrl = file?.$id; // or public URL based on how Appwrite serves it
      }

      const workspace = await databases.updateDocument(
        DATABASEID,
        WORKSPACESID,
        workspaceId,
        {
          name, 
          imageUrl: uploadedImageUrl
        }
      )

      return c.json({ data : workspace})

    }
  )
  .delete(
    "/:workspaceId",
    sessionMiddleware,
    async (c) => {
      const databases = c.get("databases")
      const user = c.get("user")

      const { workspaceId } = c.req.param()

      const member = await getMember({
        databases,
        workspaceId,
        userId : user.$id
      })

      if(!member || member.role !== MemberRole.ADMIN){
        return c.json({error : "Unauthorized"}, 401)
      }

      await databases.deleteDocument(
        DATABASEID,
        WORKSPACESID,
        workspaceId
      )

      return c.json({data : { $id : workspaceId }})
    }
  )
  .post(
    "/:workspaceId/reset-invite-code",
    sessionMiddleware,
    async (c) => {
      const databases = c.get("databases")
      const user = c.get("user")

      const { workspaceId } = c.req.param()

      const member = await getMember({
        databases,
        workspaceId,
        userId : user.$id
      })

      if(!member || member.role !== MemberRole.ADMIN){
        return c.json({error : "Unauthorized"}, 401)
      }

      const workspace = await databases.updateDocument(
        DATABASEID,
        WORKSPACESID,
        workspaceId,
        {
          inviteCode: generateInviteCode(10)
        }
      )

      return c.json({data : { $id : workspace }})
    }
  )
  .post("/:workspaceId/join",
    sessionMiddleware,
    zValidator("json", z.object({code : z.string()})),
    async (c) => {
      const { workspaceId } = c.req.param()
      const { code } = c.req.valid("json")
      const databases = c.get("databases")
      const user = c.get("user")

      const member = await getMember({
        workspaceId,
        userId : user.$id,
        databases
      })

      if(member){
        return c.json({error : "Already a member"}, 400)
      }

      const workspace = await databases.getDocument<Workspace>(
        DATABASEID,
        WORKSPACESID,
        workspaceId
      )

      if(workspace.inviteCode !== code){
        return c.json({error : "Invalid invite code"}, 400)
      }

      await databases.createDocument(
        DATABASEID,
        MEMBERSID,
        ID.unique(),
        {
          workspaceId,
          userId: user.$id,
          role : MemberRole.MEMBER
        }
      ) 

      return c.json({ data : workspace })
      
    }
  )
  .get(
    "/:workspaceId/analytics",
    sessionMiddleware,
    async (c) => {
        const databases = c.get("databases")
        const user = c.get("user")
        const { workspaceId } = c.req.param()

        const member = await getMember({
            databases,
            workspaceId,
            userId : user.$id
        })

        if(!member){
            return c.json({ error : "Unauthorized" }, 401)
        }

        const now = new Date()
        const thisMonthStart = startOfMonth(now)
        const thisMonthEnd = endOfMonth(now)
        const lastMonthStart = startOfMonth(subMonths(now,1))
        const lastMonthEnd = endOfMonth(subMonths(now,1))

        const thisMonthTasks = await databases.listDocuments(
            DATABASEID,
            TASKSID,
            [
                Query.equal("workspaceId", workspaceId),
                Query.greaterThanEqual("$createdAt", thisMonthStart.toISOString()),
                Query.lessThanEqual("$createdAt", thisMonthEnd.toISOString())
            ]
        )

        const lastMonthTasks = await databases.listDocuments(
            DATABASEID,
            TASKSID,
            [
                Query.equal("workspaceId", workspaceId),
                Query.greaterThanEqual("$createdAt", lastMonthStart.toISOString()),
                Query.lessThanEqual("$createdAt", lastMonthEnd.toISOString())
            ]
        ) 

        const taskCount = thisMonthTasks.total
        const taskDifference = taskCount - lastMonthTasks.total

        const thisMonthAssignedTasks = await databases.listDocuments(
            DATABASEID,
            TASKSID,
            [
                Query.equal("workspaceId", workspaceId),
                Query.equal("assigneeId", member.$id),
                Query.greaterThanEqual("$createdAt", thisMonthStart.toISOString()),
                Query.lessThanEqual("$createdAt", thisMonthEnd.toISOString())
            ]
        )

        const lastMonthAssignedTasks = await databases.listDocuments(
            DATABASEID,
            TASKSID,
            [
                Query.equal("workspaceId", workspaceId),
                Query.equal("assigneeId", member.$id),
                Query.greaterThanEqual("$createdAt", lastMonthStart.toISOString()),
                Query.lessThanEqual("$createdAt", lastMonthEnd.toISOString())
            ]
        ) 

        const assignedTaskCount = thisMonthAssignedTasks.total
        const assignedTaskDifference = assignedTaskCount - lastMonthAssignedTasks.total

        const thisMonthIncompleteTasks = await databases.listDocuments(
            DATABASEID,
            TASKSID,
            [
                Query.equal("workspaceId", workspaceId),
                Query.notEqual("status", TaskStatus.DONE),
                Query.greaterThanEqual("$createdAt", thisMonthStart.toISOString()),
                Query.lessThanEqual("$createdAt", thisMonthEnd.toISOString())
            ]
        )

        const lastMonthIncompleteTasks = await databases.listDocuments(
            DATABASEID,
            TASKSID,
            [
                Query.equal("workspaceId", workspaceId),
                Query.notEqual("status", TaskStatus.DONE),
                Query.greaterThanEqual("$createdAt", lastMonthStart.toISOString()),
                Query.lessThanEqual("$createdAt", lastMonthEnd.toISOString())
            ]
        )

        const incompleteTaskCount = thisMonthIncompleteTasks.total
        const incompleteTaskDifference = incompleteTaskCount - lastMonthIncompleteTasks.total

        const thisMonthCompletedTasks = await databases.listDocuments(
            DATABASEID,
            TASKSID,
            [
                Query.equal("workspaceId", workspaceId),
                Query.equal("status", TaskStatus.DONE),
                Query.greaterThanEqual("$createdAt", thisMonthStart.toISOString()),
                Query.lessThanEqual("$createdAt", thisMonthEnd.toISOString())
            ]
        )

        const lastMonthCompletedTasks = await databases.listDocuments(
            DATABASEID,
            TASKSID,
            [
                Query.equal("workspaceId", workspaceId),
                Query.equal("status", TaskStatus.DONE),
                Query.greaterThanEqual("$createdAt", lastMonthStart.toISOString()),
                Query.lessThanEqual("$createdAt", lastMonthEnd.toISOString())
            ]
        )

        const completedTaskCount = thisMonthCompletedTasks.total
        const completedTaskDifference = completedTaskCount - lastMonthCompletedTasks.total

        const thisMonthOverdueTasks = await databases.listDocuments(
            DATABASEID,
            TASKSID,
            [
                Query.equal("workspaceId", workspaceId),
                Query.notEqual("status", TaskStatus.DONE),
                Query.lessThan("dueDate", now.toISOString()),
                Query.greaterThanEqual("$createdAt", thisMonthStart.toISOString()),
                Query.lessThanEqual("$createdAt", thisMonthEnd.toISOString())
            ]
        )

        const lastMonthOverdueTasks = await databases.listDocuments(
            DATABASEID,
            TASKSID,
            [
                Query.equal("workspaceId", workspaceId),
                Query.notEqual("status", TaskStatus.DONE),
                Query.lessThan("dueDate", now.toISOString()),
                Query.greaterThanEqual("$createdAt", lastMonthStart.toISOString()),
                Query.lessThanEqual("$createdAt", lastMonthEnd.toISOString())
            ]
        )

        const overdueTaskCount = thisMonthOverdueTasks.total
        const overdueTaskDifference = overdueTaskCount - lastMonthOverdueTasks.total


        return c.json({
            data : {
                taskCount,
                taskDifference,
                assignedTaskCount,
                assignedTaskDifference,
                completedTaskCount,
                completedTaskDifference,
                incompleteTaskCount,
                incompleteTaskDifference,
                overdueTaskCount,
                overdueTaskDifference
            }
        })

    }
)

export default app;
