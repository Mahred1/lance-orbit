import {
  clientPortalSelectWithProject,
  ClientPortalWithProjectItem,
} from "@/app/types/portal.types"
import { prisma } from "@/lib/prisma"
import "server-only"
const getPortal = async (
  token: string
): Promise<ClientPortalWithProjectItem | null> => {
  try {
if(!token) return null
    const portal = await prisma.clientPortal.findUnique({
      where: {
        token,
        isActive:true
      },
      select: clientPortalSelectWithProject,
    })


    
  return portal 
    
  } catch (error) {
    console.error(error)
    throw new Error('Failed to get portal!')


  }
}

export default getPortal
