export const DEFAULT_APP_URL = 'https://otkrii-bulgaria-pwa.vercel.app';

export function getAppUrl(): string {
  return process.env.NEXT_PUBLIC_APP_URL || DEFAULT_APP_URL;
}
