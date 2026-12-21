export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  SIGNUP: '/signup',
  DASHBOARD: '/dashboard',
  PROJECTS: '/projects',
  PROJECT_DETAIL:(projectId:string)=>`/projects/${projectId}`,
  CLIENTS: '/clients',
  CLIENT_DETAIL: (id:string)=>`clients/${id}`,
  INVOICES: '/invoices',
   SETTING:'/setting',
  SUPPORT:'/support',
  PORTAL:(path:string)=> `portal/${path}`
  
} as const 