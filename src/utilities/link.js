
export const serverLink = window.location.host.includes("localhost")
  ? `https://weordr.com`
  : `https://${window.location.host || window.location.hostname}`;
