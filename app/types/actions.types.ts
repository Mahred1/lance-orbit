export type ActionReturn<T = undefined> =
  | { sucess: "true"; data: T; message: string }
  | { sucess: "false"; data?: T, message: Record<string, string> }
