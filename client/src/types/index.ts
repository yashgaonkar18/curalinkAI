export interface Paper {
  title: string;
  year?: string | number;
  authors?: string;
  abstract?: string;
  source: string;
  url?: string;
}

export interface Trial {
  title: string;
  status: string;
  location?: string;
  criteria?: string;
  source: string;
  url?: string;
}

export interface ResponseData {
  overview: string;
  insights: string;
  clinical_trials: string;
  trials: Trial[];
  sources: Paper[];
}

export interface Message {
  role: "user" | "assistant";
  text: string;
}