export type ActionReturn<T = undefined> =
  | { sucess: "true"; data: T; message: string }
  | { sucess: "false"; message: Record<string, string> }
