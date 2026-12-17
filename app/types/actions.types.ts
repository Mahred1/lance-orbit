export type ActionReturn<T = undefined> =
  | { success: "true"; data: T; message: string }
  | { success: "false"; data?: T, message: Record<string, string> }
