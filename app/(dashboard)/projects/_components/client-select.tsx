import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import type { Client } from "@/src/generated/prisma/client"
import { cn } from "cn"

type ClientSelectProps = Pick<Client, "id" | "name">
export function ClientSelect({
  clientOptions,
  isError,
}: {
  clientOptions: ClientSelectProps[]
  isError: boolean
}) {
  return (
    <Select name="client">
      <SelectTrigger className={"w-full rounded-sm"} aria-invalid={isError}>
        <SelectValue
          className={cn(isError && "text-red-400")}
          placeholder="Select a client"
        />
      </SelectTrigger>
      <SelectContent className={"rounded-[3px]"}>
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
