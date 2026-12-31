export function driveId(url: string): string | null {
  const m = url.match(/drive\.google\.com\/(?:file\/d\/|(?:open|uc)\?(?:.*&)?id=)([\w-]+)/);
  return m ? m[1] : null;
}
export const isMp4 = (url: string) => /^https?:\/\/.+\.mp4($|\?|#)/i.test(url.trim());
export const isVideoLink = (url: string) => isMp4(url) || driveId(url) !== null;
