export const API = {
  ROLES: {
    ROOT: "/roles",
    BY_ID: (id: number | string) => `/roles/${encodeURIComponent(id)}`,
    PERMISSIONS: (id: number) => `/roles/${id}/permissions`,
  },
  PERMISSIONS: {
    ROOT: "/permissions",
    GROUPS: "/permissions/groups",
  },
  LISTING_EXPORTS: {
    EXCEL: "/listing-exports/excel",
  },
  USERS: {
    ROOT: "/users",
    BY_ID: (id: number | string) => `/users/${encodeURIComponent(id)}`,
    DELETE_ALL: "/users/all",
    CHANGE_ACTIVE: (id: number) => `/users/${id}/active`,
    PHOTO: (id: number) => `/users/${id}/photo`,
  },
  USER_PROFILE: {
    ME: "/users/me",
    PASSWORD: "/users/me/password",
    PHOTO: "/users/me/photo",
  },
};
