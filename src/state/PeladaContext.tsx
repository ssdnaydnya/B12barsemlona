import { createContext, PropsWithChildren, useContext, useMemo, useState } from "react";

import { invitations as mockInvitations, nearbyPlayers, peladas as mockPeladas, ratings } from "../data/mockData";
import { Invitation, Pelada, Rating, UserProfile } from "../types";

type PeladaContextValue = {
  peladas: Pelada[];
  invitations: Invitation[];
  players: UserProfile[];
  ratings: Rating[];
  createPelada: (pelada: Pelada) => void;
  joinPelada: (peladaId: string) => void;
  ignorePelada: (peladaId: string) => void;
  respondInvitation: (invitationId: string, status: Invitation["status"]) => void;
  sendInvite: (peladaId: string, receiverUid: string) => void;
  submitRating: (rating: Rating) => void;
};

const PeladaContext = createContext<PeladaContextValue | null>(null);

export function PeladaProvider({ children }: PropsWithChildren) {
  const [peladas, setPeladas] = useState(mockPeladas);
  const [invitations, setInvitations] = useState(mockInvitations);
  const [allRatings, setAllRatings] = useState(ratings);

  const value = useMemo<PeladaContextValue>(
    () => ({
      peladas,
      invitations,
      players: nearbyPlayers,
      ratings: allRatings,
      createPelada: (pelada) => setPeladas((items) => [pelada, ...items]),
      joinPelada: (peladaId) =>
        setPeladas((items) =>
          items.map((item) =>
            item.id === peladaId ? { ...item, description: `${item.description}\nVocê confirmou presença.` } : item
          )
        ),
      ignorePelada: (peladaId) => setPeladas((items) => items.filter((item) => item.id !== peladaId)),
      respondInvitation: (invitationId, status) =>
        setInvitations((items) => items.map((item) => (item.id === invitationId ? { ...item, status } : item))),
      sendInvite: (peladaId, receiverUid) =>
        setInvitations((items) => [
          ...items,
          {
            id: `invite-${Date.now()}`,
            peladaId,
            senderUid: "user-floripa-10",
            receiverUid,
            status: "pending"
          }
        ]),
      submitRating: (rating) => setAllRatings((items) => [rating, ...items])
    }),
    [allRatings, invitations, peladas]
  );

  return <PeladaContext.Provider value={value}>{children}</PeladaContext.Provider>;
}

export function usePeladas() {
  const context = useContext(PeladaContext);
  if (!context) throw new Error("usePeladas precisa estar dentro de PeladaProvider");
  return context;
}
