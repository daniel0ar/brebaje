export interface Ceremony {
  id: number;
  projectId: number;
  description?: string;
  type: string;
  state: string;
  start_date: number;
  end_date: number;
  penalty: number;
  authProviders: object;
}
