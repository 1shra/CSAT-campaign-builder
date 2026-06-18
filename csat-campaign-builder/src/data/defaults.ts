import type { CampaignContent, CampaignStyle } from '../types';

export const STORAGE_KEY = 'csat-campaign-builder';

export const defaultContent: CampaignContent = {
  initial: {
    title: 'How was your experience?',
    subtitle: 'We value your feedback. Please take a moment to share your thoughts.',
  },
  feedback: {
    ratingType: 'stars',
    options: [
      { id: '1', label: 'Excellent' },
      { id: '2', label: 'Good' },
      { id: '3', label: 'Average' },
      { id: '4', label: 'Poor' },
    ],
    showAdditionalComment: true,
    submitButtonText: 'Submit Feedback',
  },
  thankYou: {
    mediaUrl: null,
    mediaFileName: null,
    title: 'Thank You!',
    subtitle: 'Your feedback helps us improve our service.',
    buttonText: 'Close',
  },
};

export const defaultStyle: CampaignStyle = {
  backgroundColor: '#ffffff',
  titleColor: '#111827',
  subtitleColor: '#6b7280',
  buttonColor: '#4f46e5',
  buttonTextColor: '#ffffff',
  fontSize: 16,
  fontWeight: '500',
  borderRadius: 16,
  buttonWidth: 100,
  buttonHeight: 44,
  selectedRatingColor: '#f59e0b',
  unselectedRatingColor: '#d1d5db',
};
