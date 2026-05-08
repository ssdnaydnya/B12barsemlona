import { Invitation, Pelada, Rating, UserProfile } from "../types";

export const currentUser: UserProfile = {
  uid: "user-floripa-10",
  name: "Rafa Costa",
  phone: "(48) 99999-1212",
  password: "123456",
  age: 31,
  photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400",
  positions: { primary: "Meia", secondary: "Atacante" },
  level: "Intermediário",
  bio: "Camisa 10 de domingo, bom passe e resenha garantida depois do jogo.",
  rating: 4.8,
  rating10: 9.5,
  totalGames: 42,
  location: { latitude: -27.5949, longitude: -48.5482 },
  badges: ["Craque da Resenha", "Nunca Atrasa", "B12 Barsenlona 👑"],
  isAdmin: true,
  isVerified: true,
  fineValue: 0,
  fanRatingScore: 0,
  fanRatingCount: 0,
  stats: {
    yellowCards: 2,
    redCards: 0,
    foulsCommitted: 8,
    goalsScored: 14,
    assists: 19,
    goalsConceded: 0,
    cleanSheets: 0
  }
};

export const nearbyPlayers: UserProfile[] = [
  {
    uid: "user-1",
    name: "Dudu Martins",
    phone: "(48) 98888-0001",
    password: "123456",
    age: 24,
    photo: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=400",
    positions: { primary: "Goleiro", secondary: "Zagueiro" },
    level: "Avançado",
    bio: "Fecha o gol e organiza a zaga.",
    rating: 4.9,
    rating10: 9.7,
    totalGames: 88,
    location: { latitude: -27.5902, longitude: -48.5517 },
    badges: ["Muralha", "Nunca Atrasa"],
    isAdmin: false,
    isVerified: false,
    fineValue: 0,
    fanRatingScore: 0,
    fanRatingCount: 0,
    stats: {
      yellowCards: 1,
      redCards: 0,
      foulsCommitted: 3,
      goalsScored: 0,
      assists: 2,
      goalsConceded: 11,
      cleanSheets: 7
    }
  },
  {
    uid: "user-2",
    name: "Caio Souza",
    phone: "(48) 98888-0002",
    password: "123456",
    age: 29,
    photo: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400",
    positions: { primary: "Atacante", secondary: "Ala" },
    level: "Intermediário",
    bio: "Corre até o apito final.",
    rating: 4.6,
    rating10: 8.9,
    totalGames: 53,
    location: { latitude: -27.6026, longitude: -48.5207 },
    badges: ["Artilheiro"],
    isAdmin: false,
    isVerified: false,
    fineValue: 0,
    fanRatingScore: 0,
    fanRatingCount: 0,
    stats: {
      yellowCards: 4,
      redCards: 1,
      foulsCommitted: 15,
      goalsScored: 31,
      assists: 8,
      goalsConceded: 0,
      cleanSheets: 0
    }
  },
  {
    uid: "user-3",
    name: "Bruno Lima",
    phone: "(48) 98888-0003",
    password: "123456",
    age: 35,
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400",
    positions: { primary: "Volante", secondary: "Lateral" },
    level: "Avançado",
    bio: "Marca forte, joga simples.",
    rating: 4.7,
    rating10: 9.1,
    totalGames: 71,
    location: { latitude: -27.5868, longitude: -48.5153 },
    badges: ["Motorzinho"],
    isAdmin: false,
    isVerified: false,
    fineValue: 0,
    fanRatingScore: 0,
    fanRatingCount: 0,
    stats: {
      yellowCards: 6,
      redCards: 0,
      foulsCommitted: 22,
      goalsScored: 7,
      assists: 12,
      goalsConceded: 0,
      cleanSheets: 0
    }
  }
];

export const peladas: Pelada[] = [
  {
    id: "pelada-1",
    creatorUid: "user-1",
    title: "Pelada do Campeche",
    location: { latitude: -27.6872, longitude: -48.4934 },
    address: "Arena Campeche, Florianópolis",
    dateTime: new Date(Date.now() + 1000 * 60 * 60 * 5).toISOString(),
    positionsNeeded: { Goleiro: 1, Zagueiro: 2, Meia: 1, Atacante: 2 },
    confirmedByPosition: { Goleiro: 0, Zagueiro: 1, Meia: 0, Atacante: 1 },
    status: "open",
    description: "Society 7 contra 7, jogo corrido e resenha no quiosque depois.",
    skillLevel: "Intermediário",
    isPublic: true,
    distanceKm: 8.4,
    averageConfirmedRating: 4.7,
    whatsappUrl: "https://wa.me/5548999999999"
  },
  {
    id: "pelada-2",
    creatorUid: "user-2",
    title: "Reis da Beira-Mar",
    location: { latitude: -27.5787, longitude: -48.5446 },
    address: "Quadra Beira-Mar Norte",
    dateTime: new Date(Date.now() + 1000 * 60 * 60 * 28).toISOString(),
    positionsNeeded: { Lateral: 2, Volante: 1, Meia: 2 },
    confirmedByPosition: { Lateral: 1, Volante: 0, Meia: 1 },
    status: "open",
    description: "Pelada premium de terça. Chegar 15 min antes para dividir os times.",
    skillLevel: "Avançado",
    isPublic: true,
    distanceKm: 2.1,
    averageConfirmedRating: 4.9
  },
  {
    id: "pelada-3",
    creatorUid: "user-3",
    title: "Quinta do Estreito",
    location: { latitude: -27.5881, longitude: -48.5831 },
    address: "Arena Estreito",
    dateTime: new Date(Date.now() + 1000 * 60 * 60 * 75).toISOString(),
    positionsNeeded: { Goleiro: 1, Zagueiro: 1, Ala: 2 },
    confirmedByPosition: { Goleiro: 1, Zagueiro: 0, Ala: 1 },
    status: "open",
    description: "Misto, organizado e sem carrinho criminoso.",
    skillLevel: "Iniciante",
    isPublic: false,
    distanceKm: 4.8,
    averageConfirmedRating: 4.5
  }
];

export const invitations: Invitation[] = [
  { id: "invite-1", peladaId: "pelada-1", senderUid: "user-1", receiverUid: currentUser.uid, status: "pending" },
  { id: "invite-2", peladaId: "pelada-2", senderUid: "user-2", receiverUid: currentUser.uid, status: "pending" }
];

export const ratings: Rating[] = [
  {
    id: "rating-1",
    peladaId: "pelada-old-1",
    fromUserId: "user-1",
    toUserId: currentUser.uid,
    habilidade: 5,
    fairPlay: 5,
    pontualidade: 4,
    comment: "Chegou junto e serviu dois gols.",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7).toISOString()
  }
];
