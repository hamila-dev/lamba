export const env = {
  publicBaseUrl: (process.env.NEXT_PUBLIC_BASE_URL ?? "https://lamba.cards").replace(/\/$/, ""),
};
