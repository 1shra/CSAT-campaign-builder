import { useCampaign } from '../../context/CampaignContext';
import { SectionCard } from '../common/SectionCard';
import { TextInput } from '../common/TextInput';

export function InitialFeedbackForm() {
  const { content, errors, updateInitial } = useCampaign();

  return (
    <SectionCard
      title="Initial Feedback Screen"
      description="Configure the welcome screen shown before the feedback form."
    >
      <TextInput
        id="initial-title"
        label="Title"
        value={content.initial.title}
        onChange={(v) => updateInitial('title', v)}
        placeholder="How was your experience?"
        error={errors['initial.title']}
        maxLength={100}
        showCharCount
        required
      />
      <TextInput
        id="initial-subtitle"
        label="Subtitle"
        value={content.initial.subtitle}
        onChange={(v) => updateInitial('subtitle', v)}
        placeholder="We value your feedback..."
        error={errors['initial.subtitle']}
        maxLength={250}
        showCharCount
        multiline
        rows={3}
      />
    </SectionCard>
  );
}
