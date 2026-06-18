import { useCallback, useRef, useState, type DragEvent } from 'react';
import { useCampaign } from '../../context/CampaignContext';
import { validateImageFile } from '../../utils/validation';
import { SectionCard } from '../common/SectionCard';
import { TextInput } from '../common/TextInput';

export function ThankYouForm() {
  const { content, errors, updateThankYou, setThankYouMedia } = useCampaign();
  const [imageError, setImageError] = useState<string | undefined>();
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback(
    (file: File) => {
      const error = validateImageFile(file);
      if (error) {
        setImageError(error);
        return;
      }
      setImageError(undefined);
      const reader = new FileReader();
      reader.onload = () => {
        setThankYouMedia(reader.result as string, file.name);
      };
      reader.readAsDataURL(file);
    },
    [setThankYouMedia],
  );

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
    e.target.value = '';
  };

  const onDragOver = (e: DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = (e: DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  };

  const removeImage = () => {
    setThankYouMedia(null, null);
    setImageError(undefined);
  };

  return (
    <SectionCard
      title="Thank You Screen"
      description="Configure the thank you screen shown after submission."
    >
      <div className="space-y-2">
        <span className="block text-sm font-medium text-slate-700">Media Upload</span>
        <div
          onDragOver={onDragOver}
          onDragLeave={onDragLeave}
          onDrop={onDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`relative cursor-pointer rounded-xl border-2 border-dashed p-6 text-center transition-all duration-200 ${
            isDragging
              ? 'border-indigo-400 bg-indigo-50'
              : 'border-slate-200 bg-slate-50 hover:border-indigo-300 hover:bg-indigo-50/50'
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".png,.jpg,.jpeg,.gif,image/png,image/jpeg,image/gif"
            onChange={onFileChange}
            className="hidden"
          />
          {content.thankYou.mediaUrl ? (
            <div className="space-y-3">
              <img
                src={content.thankYou.mediaUrl}
                alt="Uploaded media preview"
                className="mx-auto max-h-32 rounded-lg object-contain"
              />
              <p className="text-xs text-slate-500">{content.thankYou.mediaFileName}</p>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  removeImage();
                }}
                className="text-xs font-medium text-red-500 hover:text-red-600"
              >
                Remove image
              </button>
            </div>
          ) : (
            <div className="space-y-2">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-sm">
                <svg className="h-6 w-6 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <p className="text-sm font-medium text-slate-700">
                Drag & drop an image here, or click to browse
              </p>
              <p className="text-xs text-slate-400">PNG, JPG, JPEG, GIF</p>
            </div>
          )}
        </div>
        {imageError && <p className="text-xs text-red-500">{imageError}</p>}
      </div>

      <TextInput
        id="thankyou-title"
        label="Title"
        value={content.thankYou.title}
        onChange={(v) => updateThankYou('title', v)}
        placeholder="Thank You!"
        error={errors['thankYou.title']}
        maxLength={100}
        showCharCount
        required
      />
      <TextInput
        id="thankyou-subtitle"
        label="Subtitle"
        value={content.thankYou.subtitle}
        onChange={(v) => updateThankYou('subtitle', v)}
        placeholder="Your feedback helps us improve..."
        error={errors['thankYou.subtitle']}
        maxLength={250}
        showCharCount
        multiline
        rows={3}
      />
      <TextInput
        id="thankyou-button-text"
        label="Button Text"
        value={content.thankYou.buttonText}
        onChange={(v) => updateThankYou('buttonText', v)}
        placeholder="Close"
        error={errors['thankYou.buttonText']}
        required
      />
    </SectionCard>
  );
}
