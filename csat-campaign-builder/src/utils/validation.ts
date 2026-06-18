import type { CampaignContent } from '../types';
import { SUPPORTED_IMAGE_TYPES } from '../types';

export function validateTitle(value: string): string | undefined {
  if (!value.trim()) return 'Title is required';
  if (value.length > 100) return 'Title must be 100 characters or less';
  return undefined;
}

export function validateSubtitle(value: string): string | undefined {
  if (value.length > 250) return 'Subtitle must be 250 characters or less';
  return undefined;
}

export function validateButtonText(value: string): string | undefined {
  if (!value.trim()) return 'Button text is required';
  return undefined;
}

export function validateOptionLabel(value: string): string | undefined {
  if (!value.trim()) return 'Option cannot be empty';
  return undefined;
}

export function validateImageFile(file: File): string | undefined {
  if (!SUPPORTED_IMAGE_TYPES.includes(file.type as (typeof SUPPORTED_IMAGE_TYPES)[number])) {
    return 'Only PNG, JPG, JPEG, and GIF formats are supported';
  }
  return undefined;
}

export function getContentErrors(content: CampaignContent): Record<string, string | undefined> {
  return {
    'initial.title': validateTitle(content.initial.title),
    'initial.subtitle': validateSubtitle(content.initial.subtitle),
    'feedback.submitButtonText': validateButtonText(content.feedback.submitButtonText),
    'thankYou.title': validateTitle(content.thankYou.title),
    'thankYou.subtitle': validateSubtitle(content.thankYou.subtitle),
    'thankYou.buttonText': validateButtonText(content.thankYou.buttonText),
    ...content.feedback.options.reduce<Record<string, string | undefined>>((acc, opt) => {
      acc[`feedback.options.${opt.id}`] = validateOptionLabel(opt.label);
      return acc;
    }, {}),
  };
}
