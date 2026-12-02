export const API = {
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
