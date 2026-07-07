export type Room = {
  id: number;
  title: string;
  city: string;
  rent: number;
  type: "Shared" | "Private";

  description: string;
  image: string;

  ownerName:string;
  contact:string;

  wifi: boolean;
  furnished: boolean;
  parking: boolean;
};