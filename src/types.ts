import { levels, positions } from "./theme";

export type Position = (typeof positions)[number];
export type SkillLevel = (typeof levels)[number];

export type GeoPointLike = {
  latitude: number;
  longitude: number;
};

export type UserProfile = {
  uid: string;
  name: string;
  phone: string;
  password: string;
  age: number;
  photo: string;
  positions: {
    primary: Position;
    secondary: Position;
  };
  level: SkillLevel;
  bio: string;
  rating: number;
  rating10: number;
  totalGames: number;
  location: GeoPointLike;
  badges: string[];
  isAdmin: boolean;
  isVerified: boolean;
  fineValue: number;
  fanRatingScore: number;
  fanRatingCount: number;
  accountGroup?: string;
  bestGoalkeeperOfMonth?: boolean;
  mostVotedPlayer?: boolean;
  stats: PlayerStats;
};

export type PlayerStats = {
  yellowCards: number;
  redCards: number;
  foulsCommitted: number;
  goalsScored: number;
  assists: number;
  goalsConceded: number;
  cleanSheets: number;
};

export type Pelada = {
  id: string;
  creatorUid: string;
  title: string;
  location: GeoPointLike;
  address: string;
  dateTime: string;
  positionsNeeded: Partial<Record<Position, number>>;
  confirmedByPosition: Partial<Record<Position, number>>;
  status: "open" | "closed" | "finished";
  description: string;
  skillLevel: SkillLevel;
  isPublic: boolean;
  distanceKm: number;
  averageConfirmedRating: number;
  whatsappUrl?: string;
};

export type Participant = {
  peladaId: string;
  userId: string;
  confirmed: boolean;
  positionChosen: Position;
};

export type Invitation = {
  id: string;
  peladaId: string;
  senderUid: string;
  receiverUid: string;
  status: "pending" | "accepted" | "declined";
};

export type Rating = {
  id: string;
  peladaId: string;
  fromUserId: string;
  toUserId: string;
  habilidade: number;
  fairPlay: number;
  pontualidade: number;
  comment?: string;
  timestamp: string;
};
