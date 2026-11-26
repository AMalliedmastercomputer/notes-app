export const NOTE_TEXT_MAX_LENGTH = 200;

export interface SavedNote {
  id: string;
  title: string;
  text: string;
  important: boolean;
  createdAt: string;
}
