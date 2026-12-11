/**
 * Images from the connected portfolio repo (github.com/ndodeja95/portfolio, /img folder),
 * served through jsDelivr's GitHub CDN. Every usage keeps a non-image fallback underneath.
 */
const REPO_CDN = "https://cdn.jsdelivr.net/gh/ndodeja95/portfolio@main/img/"

export function repoImg(file: string): string {
  return `${REPO_CDN}${file}`
}
