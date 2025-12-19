
// public fileds of user to be sent in responses

export const safeUserSelect = {
    id: true,
    name: true,
    bio: true,
    profilePicture: true,
    createdAt: true,
    updatedAt: true,
}

export const privateUserSelect = {
  ...safeUserSelect,
  email: true,
};