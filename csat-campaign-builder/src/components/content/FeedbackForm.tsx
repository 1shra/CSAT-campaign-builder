import { useCampaign } from '../../context/CampaignContext';
import { Button } from '../common/Button';
import { SectionCard } from '../common/SectionCard';
import { TextInput } from '../common/TextInput';
import { ToggleSwitch } from '../common/ToggleSwitch';

export function FeedbackForm() {
  const {
    content,
    errors,
    setRatingType,
    addFeedbackOption,
    updateFeedbackOption,
    removeFeedbackOption,
    updateFeedback,
  } = useCampaign();

  const { feedback } = content;
  const canAdd = feedback.options.length < 10;
  const canRemove = feedback.options.length > 1;

  return (
    <SectionCard
      title="Feedback Screen"
      description="Configure the rating and feedback options."
    >
      <div className="space-y-2">
        <span className="block text-sm font-medium text-slate-700">Rating Type</span>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setRatingType('stars')}
            className={`flex flex-1 items-center justify-center gap-2 rounded-lg border px-4 py-3 text-sm font-medium transition-all duration-200 ${
              feedback.ratingType === 'stars'
                ? 'border-indigo-500 bg-indigo-50 text-indigo-700 shadow-sm'
                : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
            }`}
          >
            <span className="text-lg">★</span> Stars
          </button>
          <button
            type="button"
            onClick={() => setRatingType('numbers')}
            className={`flex flex-1 items-center justify-center gap-2 rounded-lg border px-4 py-3 text-sm font-medium transition-all duration-200 ${
              feedback.ratingType === 'numbers'
                ? 'border-indigo-500 bg-indigo-50 text-indigo-700 shadow-sm'
                : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
            }`}
          >
            <span className="text-lg font-bold">1-5</span> Numbers
          </button>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-slate-700">Feedback Options</span>
          <span className="text-xs text-slate-400">
            {feedback.options.length}/10
          </span>
        </div>
        <div className="space-y-2">
          {feedback.options.map((option, index) => (
            <div key={option.id} className="flex items-start gap-2">
              <span className="mt-2.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-medium text-slate-500">
                {index + 1}
              </span>
              <div className="flex-1">
                <TextInput
                  id={`option-${option.id}`}
                  label="Option"
                  hideLabel
                  value={option.label}
                  onChange={(v) => updateFeedbackOption(option.id, v)}
                  placeholder="Enter option label"
                  error={errors[`feedback.options.${option.id}`]}
                />
              </div>
              <Button
                variant="danger"
                size="sm"
                onClick={() => removeFeedbackOption(option.id)}
                disabled={!canRemove}
                className="mt-1 shrink-0"
                aria-label={`Delete option ${index + 1}`}
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </Button>
            </div>
          ))}
        </div>
        <Button
          variant="secondary"
          size="sm"
          onClick={addFeedbackOption}
          disabled={!canAdd}
          className="w-full"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add Option
        </Button>
      </div>

      <ToggleSwitch
        id="additional-comment"
        label="Additional Comment"
        description="Allow users to leave a written comment with their feedback."
        checked={feedback.showAdditionalComment}
        onChange={(checked) => updateFeedback('showAdditionalComment', checked)}
      />

      <TextInput
        id="submit-button-text"
        label="Submit Button Text"
        value={feedback.submitButtonText}
        onChange={(v) => updateFeedback('submitButtonText', v)}
        placeholder="Submit Feedback"
        error={errors['feedback.submitButtonText']}
        required
      />
    </SectionCard>
  );
}
