/**
 * Permission/Action constants for role-based access control
 * These permissions define what actions each role can perform in the system
 */

/**
 * Resource-based action permissions
 * Each resource has CRUD operations and specific actions
 */
export enum Permission {
  // ==================== EXAM PERMISSIONS ====================
  EXAM_CREATE = "EXAM:CREATE",
  EXAM_READ = "EXAM:READ",
  EXAM_SCHEDULE = "EXAM:SCHEDULE",
  EXAM_VIEW_ALL = "EXAM:VIEW_ALL",
  EXAM_GENERATE_ROLL_NUMBER = "EXAM:GENERATE_ROLL_NUMBER",
  EXAM_VIEW_RESULTS = "EXAM:VIEW_RESULTS",
  EXAM_PUBLISH_RESULTS = "EXAM:PUBLISH_RESULTS",

  // ==================== QUESTION PERMISSIONS ====================
  QUESTION_CREATE = "QUESTION:CREATE",
  QUESTION_VALIDATE = "QUESTION:VALIDATE",

  // ==================== CENTER PERMISSIONS ====================
  CENTER_CREATE = "CENTER:CREATE",
  CENTER_READ = "CENTER:READ",
  CENTER_UPDATE = "CENTER:UPDATE",
  CENTER_DELETE = "CENTER:DELETE",
  CENTER_ALLOCATE = "CENTER:ALLOCATE",
  CENTER_VIEW_ALLOCATION = "CENTER:VIEW_ALLOCATION",

  // ==================== USER PERMISSIONS ====================
  USER_REGISTER_EXAM = "USER:REGISTER_EXAM",
  USER_VIEW_EXAM = "USER:VIEW_EXAM",
  USER_VIEW_RESULTS = "USER:VIEW_RESULTS",
  USER_DOWNLOAD_ADMIT_CARD = "USER:DOWNLOAD_ADMIT_CARD",
  USER_VIEW_PROFILE = "USER:VIEW_PROFILE",
  USER_UPDATE_PROFILE = "USER:UPDATE_PROFILE",

  // ==================== RESULT PERMISSIONS ====================
  RESULT_GENERATE = "RESULT:GENERATE",
  RESULT_VIEW = "RESULT:VIEW",
  RESULT_PUBLISH = "RESULT:PUBLISH",
  RESULT_EXPORT = "RESULT:EXPORT",

  // ==================== SETTINGS PERMISSIONS ====================
  SETTINGS_READ = "SETTINGS:READ",
  SETTINGS_UPDATE = "SETTINGS:UPDATE",
}

/**
 * Permission mapping by role
 * Defines what permissions each role has access to
 */
export const ROLE_PERMISSIONS = {
  BOARD: [
    // Exam Management
    Permission.EXAM_CREATE,
    Permission.EXAM_READ,
    Permission.EXAM_SCHEDULE,
    Permission.EXAM_VIEW_ALL,
    Permission.EXAM_GENERATE_ROLL_NUMBER,

    // Center Management
    Permission.CENTER_CREATE,
    Permission.CENTER_READ,
    Permission.CENTER_UPDATE,
    Permission.CENTER_DELETE,
    Permission.CENTER_ALLOCATE,
    Permission.CENTER_VIEW_ALLOCATION,

    // Results
    Permission.RESULT_GENERATE,
    Permission.RESULT_VIEW,
    Permission.RESULT_PUBLISH,
    Permission.RESULT_EXPORT,

    // Settings
    Permission.SETTINGS_READ,
    Permission.SETTINGS_UPDATE,
  ],

  USER: [
    // Exam Registration
    Permission.USER_REGISTER_EXAM,
    Permission.USER_VIEW_EXAM,
    Permission.USER_VIEW_RESULTS,
    Permission.USER_DOWNLOAD_ADMIT_CARD,

    // Profile
    Permission.USER_VIEW_PROFILE,
    Permission.USER_UPDATE_PROFILE,
  ],

  CENTER: [
    // Center Management (own center)
    Permission.CENTER_READ,
    Permission.CENTER_UPDATE, // Only for their own center
    Permission.CENTER_VIEW_ALLOCATION,

    // Exam View (assigned to their center)
    Permission.EXAM_READ,
  ],

  CONTRIBUTOR: [
    // Question Management
    Permission.QUESTION_CREATE,
    Permission.EXAM_READ,
  ],

  VALIDATOR: [
    // Validation
    Permission.QUESTION_VALIDATE,
    Permission.EXAM_READ,
  ],
};

/**
 * Helper function to check if a role has a specific permission
 */
export function hasPermission(role: string, permission: Permission): boolean {
  const rolePermissions = ROLE_PERMISSIONS[role] || [];
  return rolePermissions.includes(permission);
}

/**
 * Helper function to get all permissions for a role
 */
export function getRolePermissions(role: string): Permission[] {
  return ROLE_PERMISSIONS[role] || [];
}

/**
 * Helper function to check if user has any of the required permissions
 */
export function hasAnyPermission(
  role: string,
  permissions: Permission[]
): boolean {
  const rolePermissions = ROLE_PERMISSIONS[role] || [];
  return permissions.some((permission) => rolePermissions.includes(permission));
}

/**
 * Helper function to check if user has all required permissions
 */
export function hasAllPermissions(
  role: string,
  permissions: Permission[]
): boolean {
  const rolePermissions = ROLE_PERMISSIONS[role] || [];
  return permissions.every((permission) =>
    rolePermissions.includes(permission)
  );
}
