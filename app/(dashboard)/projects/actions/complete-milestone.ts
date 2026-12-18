'use server'
import { ROUTES } from "@/app/constants/routes"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { headers } from "next/headers"

const completeMilestone =async(projectId:string,milestoneId:string)=>{

     const session = await auth.api.getSession({
        headers: await headers(),
      })
    
      if (!session) {
        return {
          success: "false",
          message: { error: "You are't authorized to create a message" },
        }
      }

       const project= await prisma.project.findFirst({
          where:{
              id:projectId,
              ownerId:session.user.id
          }
        })
      
        if(!project){
          return{
              success:'false',
              message:{'error':'Project not found.'}
          }
        }

        const completedMilestone = await prisma.milestone.update({
            data:{
                done:true
            },
            where:{
                id:milestoneId,
                projectId
            }
        })


        revalidatePath(ROUTES.PROJECT_DETAIL(projectId))
}

export default completeMilestone