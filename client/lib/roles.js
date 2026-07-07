import { STAFF_ROLES } from "./constants";

export function isStaffRole(role) {
  return STAFF_ROLES.includes(role);
}

export function canAccessDashboard(role) {
  return isStaffRole(role);
}
