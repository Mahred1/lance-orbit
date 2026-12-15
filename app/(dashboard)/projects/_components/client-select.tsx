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
export function ClientSelect({clientOptions}:{clientOptions:ClientSelectProps[]}) {
  return (
    <Select name='client' >
      <SelectTrigger className="w-full rounded-sm">
        <SelectValue  placeholder="Select a client" />
      </SelectTrigger>
      <SelectContent  className={'rounded-[3px]'}>
        <SelectGroup>
          <SelectLabel>Clients</SelectLabel>
          {clientOptions.map((option) => (
            <SelectItem key={option.id} label={option.name} value={option.id}>
              {option.name}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}
