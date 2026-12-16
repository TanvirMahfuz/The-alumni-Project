// A nav link is current when the page is its path, one below it, or one it lists in match
export const isActiveLink = (link, pathname) =>
  (link.match ?? [link.to]).some((path) => pathname === path || pathname.startsWith(`${path}/`));
