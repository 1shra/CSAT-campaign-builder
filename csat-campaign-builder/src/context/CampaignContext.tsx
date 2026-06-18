import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type {
  CampaignContent,
  CampaignStyle,
  FeedbackOption,
  MainTab,
  PreviewScreen,
  RatingType,
} from '../types';
import { defaultContent, defaultStyle } from '../data/defaults';
import { clearStoredCampaign, useInitialCampaignData, useLocalStoragePersistence } from '../hooks/useLocalStorage';
import { getContentErrors } from '../utils/validation';

interface CampaignContextValue {
  content: CampaignContent;
  style: CampaignStyle;
  mainTab: MainTab;
  previewScreen: PreviewScreen;
  errors: Record<string, string | undefined>;
  setMainTab: (tab: MainTab) => void;
  setPreviewScreen: (screen: PreviewScreen) => void;
  updateInitial: (field: keyof CampaignContent['initial'], value: string) => void;
  updateFeedback: <K extends keyof CampaignContent['feedback']>(
    field: K,
    value: CampaignContent['feedback'][K],
  ) => void;
  setRatingType: (type: RatingType) => void;
  addFeedbackOption: () => void;
  updateFeedbackOption: (id: string, label: string) => void;
  removeFeedbackOption: (id: string) => void;
  updateThankYou: <K extends keyof CampaignContent['thankYou']>(
    field: K,
    value: CampaignContent['thankYou'][K],
  ) => void;
  setThankYouMedia: (url: string | null, fileName: string | null) => void;
  updateStyle: <K extends keyof CampaignStyle>(field: K, value: CampaignStyle[K]) => void;
  resetToDefault: () => void;
}

const CampaignContext = createContext<CampaignContextValue | null>(null);

function generateId(): string {
  return crypto.randomUUID();
}

export function CampaignProvider({ children }: { children: ReactNode }) {
  const initialData = useInitialCampaignData();
  const [content, setContent] = useState<CampaignContent>(initialData.content);
  const [style, setStyle] = useState<CampaignStyle>(initialData.style);
  const [mainTab, setMainTab] = useState<MainTab>('content');
  const [previewScreen, setPreviewScreen] = useState<PreviewScreen>('initial');

  useLocalStoragePersistence(content, style);

  const errors = useMemo(() => getContentErrors(content), [content]);

  const updateInitial = useCallback(
    (field: keyof CampaignContent['initial'], value: string) => {
      setContent((prev) => ({
        ...prev,
        initial: { ...prev.initial, [field]: value },
      }));
    },
    [],
  );

  const updateFeedback = useCallback(
    <K extends keyof CampaignContent['feedback']>(
      field: K,
      value: CampaignContent['feedback'][K],
    ) => {
      setContent((prev) => ({
        ...prev,
        feedback: { ...prev.feedback, [field]: value },
      }));
    },
    [],
  );

  const setRatingType = useCallback((type: RatingType) => {
    updateFeedback('ratingType', type);
  }, [updateFeedback]);

  const addFeedbackOption = useCallback(() => {
    setContent((prev) => {
      if (prev.feedback.options.length >= 10) return prev;
      const newOption: FeedbackOption = {
        id: generateId(),
        label: `Option ${prev.feedback.options.length + 1}`,
      };
      return {
        ...prev,
        feedback: {
          ...prev.feedback,
          options: [...prev.feedback.options, newOption],
        },
      };
    });
  }, []);

  const updateFeedbackOption = useCallback((id: string, label: string) => {
    setContent((prev) => ({
      ...prev,
      feedback: {
        ...prev.feedback,
        options: prev.feedback.options.map((opt) =>
          opt.id === id ? { ...opt, label } : opt,
        ),
      },
    }));
  }, []);

  const removeFeedbackOption = useCallback((id: string) => {
    setContent((prev) => {
      if (prev.feedback.options.length <= 1) return prev;
      return {
        ...prev,
        feedback: {
          ...prev.feedback,
          options: prev.feedback.options.filter((opt) => opt.id !== id),
        },
      };
    });
  }, []);

  const updateThankYou = useCallback(
    <K extends keyof CampaignContent['thankYou']>(
      field: K,
      value: CampaignContent['thankYou'][K],
    ) => {
      setContent((prev) => ({
        ...prev,
        thankYou: { ...prev.thankYou, [field]: value },
      }));
    },
    [],
  );

  const setThankYouMedia = useCallback((url: string | null, fileName: string | null) => {
    setContent((prev) => ({
      ...prev,
      thankYou: {
        ...prev.thankYou,
        mediaUrl: url,
        mediaFileName: fileName,
      },
    }));
  }, []);

  const updateStyle = useCallback(
    <K extends keyof CampaignStyle>(field: K, value: CampaignStyle[K]) => {
      setStyle((prev) => ({ ...prev, [field]: value }));
    },
    [],
  );

  const resetToDefault = useCallback(() => {
    setContent(defaultContent);
    setStyle(defaultStyle);
    setMainTab('content');
    setPreviewScreen('initial');
    clearStoredCampaign();
  }, []);

  const value = useMemo<CampaignContextValue>(
    () => ({
      content,
      style,
      mainTab,
      previewScreen,
      errors,
      setMainTab,
      setPreviewScreen,
      updateInitial,
      updateFeedback,
      setRatingType,
      addFeedbackOption,
      updateFeedbackOption,
      removeFeedbackOption,
      updateThankYou,
      setThankYouMedia,
      updateStyle,
      resetToDefault,
    }),
    [
      content,
      style,
      mainTab,
      previewScreen,
      errors,
      updateInitial,
      updateFeedback,
      setRatingType,
      addFeedbackOption,
      updateFeedbackOption,
      removeFeedbackOption,
      updateThankYou,
      setThankYouMedia,
      updateStyle,
      resetToDefault,
    ],
  );

  return (
    <CampaignContext.Provider value={value}>{children}</CampaignContext.Provider>
  );
}

export function useCampaign(): CampaignContextValue {
  const ctx = useContext(CampaignContext);
  if (!ctx) {
    throw new Error('useCampaign must be used within CampaignProvider');
  }
  return ctx;
}
