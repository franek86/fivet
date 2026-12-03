import { formatDistanceToNow } from "date-fns";

/* 
  Format time from
  e.g. less than a minute ago
        2 minutes ago
        15 minutes ago
        about 1 hour ago
        3 hours ago
        1 day ago
        5 days ago
*/
export function formatRelativeTime(date) {
  return formatDistanceToNow(new Date(date), {
    addSuffix: true,
  });
}
