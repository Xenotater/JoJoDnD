export interface CommunityResource {
  id: number;
  name: string;
  description: string;
  link: string;
  variants?: string;
  meta?: string;
  upvotes?: number;
  status?: string;
  contact?: string;
  username?: string;
  modified_ts?: Date;
  insert_ts?: Date;
  clones: number;
}

export type ResourceSort = "A-Z" | "Top" | "New";

export interface PatchNote {
  version?: string;
  type: "system" | "website";
  title?: string;
  date: Date;
  notes: (string | NestedNote)[];
}

export interface NestedNote {
  content: string;
  notes?: (string | NestedNote)[];
}