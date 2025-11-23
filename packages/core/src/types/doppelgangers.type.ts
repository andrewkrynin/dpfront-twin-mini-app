export interface IDoppelganger {
  id: number;
  doppelgangerAiId: string;
  ownerServiceUserId: number;
  name?: string;
  description?: string;
  avatarImageUrl?: string;
  isPublic?: boolean;
  creationDate: Date;
  updatedAt: Date;
  mediaSources: unknown[];
}
