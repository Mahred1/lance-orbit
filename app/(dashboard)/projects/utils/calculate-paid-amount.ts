import { ProjectDetail } from "@/app/types/project.types";

type ProjectPayment= ProjectDetail['payments'][0]

export function calculatePaidAmount(payments:ProjectPayment[]){
    const paidAmount =payments.reduce((total,payment)=>total + payment?.amount,0)
    return paidAmount
}