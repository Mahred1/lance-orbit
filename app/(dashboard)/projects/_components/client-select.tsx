import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Client } from "@/src/generated/prisma/client"



type ClientSelectProps =Pick<Client, "id" | "name">
export function ClientSelect({clients}:{clients:ClientSelectProps[]}) {
  return (
    <Select name="client" >
      <SelectTrigger className="w-full">
        <SelectValue placeholder="Select a client" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Clients</SelectLabel>
          {clients.map((client) => (
            <SelectItem key={client.id} value={client.name}>
              {client.name}
              <input type="hidden" name="clientId" value={client.id} />
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}
