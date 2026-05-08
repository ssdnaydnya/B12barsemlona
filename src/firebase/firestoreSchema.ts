export const firestoreCollections = {
  users: "Users",
  peladas: "Peladas",
  participants: "Participants",
  invitations: "Invitations",
  ratings: "Ratings"
} as const;

export const firestoreIndexes = [
  "Peladas: status + dateTime",
  "Invitations: receiverUid + status",
  "Participants: userId + confirmed",
  "Ratings: toUserId + timestamp"
];
