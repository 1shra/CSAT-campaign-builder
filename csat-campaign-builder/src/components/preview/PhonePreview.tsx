import { useState } from 'react';
import { useCampaign } from '../../context/CampaignContext';
import type { PreviewScreen } from '../../types';
import { RatingPreview } from './RatingPreview';

const screenTabs: { id: PreviewScreen; label: string }[] = [
  { id: 'initial', label: 'Initial' },
  { id: 'feedback', label: 'Feedback' },
  { id: 'thankYou', label: 'Thank You' },
];

export function PhonePreview() {
  const { content, style, previewScreen, setPreviewScreen } = useCampaign();
  const [selectedRating, setSelectedRating] = useState(4);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  const popupStyle = {
    backgroundColor: style.backgroundColor,
    borderRadius: `${style.borderRadius}px`,
    fontSize: `${style.fontSize}px`,
    fontWeight: style.fontWeight,
  };

  const titleStyle = { color: style.titleColor };
  const subtitleStyle = { color: style.subtitleColor };
  const buttonStyle = {
    backgroundColor: style.buttonColor,
    color: style.buttonTextColor,
    width: `${style.buttonWidth}%`,
    height: `${style.buttonHeight}px`,
    borderRadius: `${Math.min(style.borderRadius, 12)}px`,
  };

  return (
    <div className="flex flex-col items-center">
      <div className="mb-4 flex gap-1 rounded-lg bg-slate-100 p-1">
        {screenTabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setPreviewScreen(tab.id)}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-all duration-200 ${
              previewScreen === tab.id
                ? 'bg-white text-indigo-700 shadow-sm'
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="relative mx-auto w-[280px]">
        <div className="rounded-[2.5rem] border-[6px] border-slate-800 bg-slate-800 p-2 shadow-2xl">
          <div className="absolute left-1/2 top-4 z-10 h-5 w-24 -translate-x-1/2 rounded-full bg-slate-800" />
          <div className="relative overflow-hidden rounded-[2rem] bg-slate-100" style={{ height: '520px' }}>
            <div className="flex h-8 items-end justify-center pb-0.5">
              <span className="text-[10px] font-medium text-slate-400">9:41</span>
            </div>

            <div className="flex h-[calc(100%-2rem)] items-center justify-center p-4">
              <div
                className="w-full max-w-[240px] p-5 shadow-lg transition-all duration-300"
                style={popupStyle}
              >
                {previewScreen === 'initial' && (
                  <div className="flex flex-col items-center gap-4 text-center">
                    <h2
                      className="text-lg font-semibold leading-tight"
                      style={titleStyle}
                    >
                      {content.initial.title || 'Title'}
                    </h2>
                    <p
                      className="text-sm leading-relaxed"
                      style={subtitleStyle}
                    >
                      {content.initial.subtitle || 'Subtitle'}
                    </p>
                    <button
                      type="button"
                      className="mt-2 flex items-center justify-center text-sm font-medium transition-opacity hover:opacity-90"
                      style={buttonStyle}
                      onClick={() => setPreviewScreen('feedback')}
                    >
                      Continue
                    </button>
                  </div>
                )}

                {previewScreen === 'feedback' && (
                  <div className="flex flex-col items-center gap-4">
                    <h2
                      className="text-center text-base font-semibold"
                      style={titleStyle}
                    >
                      Rate your experience
                    </h2>
                    <RatingPreview
                      ratingType={content.feedback.ratingType}
                      selectedRating={selectedRating}
                      onSelect={setSelectedRating}
                      selectedColor={style.selectedRatingColor}
                      unselectedColor={style.unselectedRatingColor}
                      interactive
                    />
                    <div className="w-full space-y-2">
                      {content.feedback.options.map((option) => (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => setSelectedOption(option.id)}
                          className="w-full rounded-lg border px-3 py-2 text-left text-sm transition-all duration-150"
                          style={{
                            borderColor:
                              selectedOption === option.id
                                ? style.buttonColor
                                : '#e5e7eb',
                            backgroundColor:
                              selectedOption === option.id
                                ? `${style.buttonColor}10`
                                : 'transparent',
                            color: style.titleColor,
                          }}
                        >
                          {option.label || 'Option'}
                        </button>
                      ))}
                    </div>
                    {content.feedback.showAdditionalComment && (
                      <textarea
                        readOnly
                        placeholder="Additional comments (optional)"
                        className="w-full resize-none rounded-lg border border-slate-200 bg-white/50 px-3 py-2 text-sm placeholder:text-slate-400"
                        rows={2}
                        style={{ color: style.subtitleColor }}
                      />
                    )}
                    <button
                      type="button"
                      className="flex items-center justify-center text-sm font-medium transition-opacity hover:opacity-90"
                      style={buttonStyle}
                      onClick={() => setPreviewScreen('thankYou')}
                    >
                      {content.feedback.submitButtonText || 'Submit'}
                    </button>
                  </div>
                )}

                {previewScreen === 'thankYou' && (
                  <div className="flex flex-col items-center gap-4 text-center">
                    {content.thankYou.mediaUrl && (
                      <img
                        src={content.thankYou.mediaUrl}
                        alt="Thank you"
                        className="max-h-24 w-auto rounded-lg object-contain"
                      />
                    )}
                    <h2
                      className="text-lg font-semibold leading-tight"
                      style={titleStyle}
                    >
                      {content.thankYou.title || 'Thank You!'}
                    </h2>
                    <p
                      className="text-sm leading-relaxed"
                      style={subtitleStyle}
                    >
                      {content.thankYou.subtitle || 'Subtitle'}
                    </p>
                    <button
                      type="button"
                      className="mt-1 flex items-center justify-center text-sm font-medium transition-opacity hover:opacity-90"
                      style={buttonStyle}
                    >
                      {content.thankYou.buttonText || 'Close'}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
        <div className="absolute -right-1 top-28 h-16 w-1 rounded-r bg-slate-800" />
        <div className="absolute -left-1 top-20 h-8 w-1 rounded-l bg-slate-800" />
        <div className="absolute -left-1 top-32 h-12 w-1 rounded-l bg-slate-800" />
      </div>
    </div>
  );
}
