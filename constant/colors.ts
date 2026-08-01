export const colors = {
  primary: "#017BFF",
  secondary: "#2D318B",
  white: "#FFFFFF",
} as const;

export type AppColor = (typeof colors)[keyof typeof colors];
