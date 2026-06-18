export type RatingType = 'stars' | 'numbers';

export type FontWeight = '400' | '500' | '600' | '700';

export type MainTab = 'content' | 'styling';

export type PreviewScreen = 'initial' | 'feedback' | 'thankYou';

export interface FeedbackOption {
  id: string;
  label: string;
}

export interface InitialContent {
  title: string;
  subtitle: string;
}

export interface FeedbackContent {
  ratingType: RatingType;
  options: FeedbackOption[];
  showAdditionalComment: boolean;
  submitButtonText: string;
}

export interface ThankYouContent {
  mediaUrl: string | null;
  mediaFileName: string | null;
  title: string;
  subtitle: string;
  buttonText: string;
}

export interface CampaignContent {
  initial: InitialContent;
  feedback: FeedbackContent;
  thankYou: ThankYouContent;
}

export interface CampaignStyle {
  backgroundColor: string;
  titleColor: string;
  subtitleColor: string;
  buttonColor: string;
  buttonTextColor: string;
  fontSize: number;
  fontWeight: FontWeight;
  borderRadius: number;
  buttonWidth: number;
  buttonHeight: number;
  selectedRatingColor: string;
  unselectedRatingColor: string;
}

export interface CampaignState {
  content: CampaignContent;
  style: CampaignStyle;
  mainTab: MainTab;
  previewScreen: PreviewScreen;
}

export interface ValidationErrors {
  [key: string]: string | undefined;
}

export const SUPPORTED_IMAGE_TYPES = [
  'image/png',
  'image/jpeg',
  'image/jpg',
  'image/gif',
] as const;

export const SUPPORTED_IMAGE_EXTENSIONS = ['.png', '.jpg', '.jpeg', '.gif'];
