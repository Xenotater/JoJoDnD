export interface RulesTabData {
  title: string;
  sections: {
    heading: string;
    extraSearches?: Record<string, string[]>;
    items: {
      subheading: string;
      details: string[];
      compactDetails?: string[];
      other?: string[];
    }[]
  }[]
}