export interface Feature {
  id: number;
  title: string;
  description: string | null;
  votes: number;
  createdAt: Date;
}

export interface CreateFeatureRequest {
  title: string;
  description?: string;
}

export interface UpdateFeatureRequest {
  title?: string;
  description?: string;
}