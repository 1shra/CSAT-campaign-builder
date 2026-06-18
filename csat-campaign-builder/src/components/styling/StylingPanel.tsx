import { useCampaign } from '../../context/CampaignContext';
import type { FontWeight } from '../../types';
import { ColorPicker } from '../common/ColorPicker';
import { RangeSlider } from '../common/RangeSlider';
import { SectionCard } from '../common/SectionCard';

const fontWeightOptions: { value: FontWeight; label: string }[] = [
  { value: '400', label: 'Regular (400)' },
  { value: '500', label: 'Medium (500)' },
  { value: '600', label: 'Semibold (600)' },
  { value: '700', label: 'Bold (700)' },
];

export function StylingPanel() {
  const { style, updateStyle } = useCampaign();

  return (
    <div className="space-y-5">
      <SectionCard title="Colors" description="Customize the color scheme of your CSAT popup.">
        <div className="grid gap-5 sm:grid-cols-2">
          <ColorPicker
            id="bg-color"
            label="Background Color"
            value={style.backgroundColor}
            onChange={(v) => updateStyle('backgroundColor', v)}
          />
          <ColorPicker
            id="title-color"
            label="Title Color"
            value={style.titleColor}
            onChange={(v) => updateStyle('titleColor', v)}
          />
          <ColorPicker
            id="subtitle-color"
            label="Subtitle Color"
            value={style.subtitleColor}
            onChange={(v) => updateStyle('subtitleColor', v)}
          />
          <ColorPicker
            id="button-color"
            label="Button Color"
            value={style.buttonColor}
            onChange={(v) => updateStyle('buttonColor', v)}
          />
          <ColorPicker
            id="button-text-color"
            label="Button Text Color"
            value={style.buttonTextColor}
            onChange={(v) => updateStyle('buttonTextColor', v)}
          />
        </div>
      </SectionCard>

      <SectionCard title="Typography" description="Adjust text appearance across all screens.">
        <RangeSlider
          id="font-size"
          label="Font Size"
          value={style.fontSize}
          onChange={(v) => updateStyle('fontSize', v)}
          min={12}
          max={24}
          unit="px"
        />
        <div className="space-y-1.5">
          <label htmlFor="font-weight" className="block text-sm font-medium text-slate-700">
            Font Weight
          </label>
          <select
            id="font-weight"
            value={style.fontWeight}
            onChange={(e) => updateStyle('fontWeight', e.target.value as FontWeight)}
            className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 transition-colors hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            {fontWeightOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </SectionCard>

      <SectionCard title="Container" description="Shape and layout of the popup container.">
        <RangeSlider
          id="border-radius"
          label="Border Radius"
          value={style.borderRadius}
          onChange={(v) => updateStyle('borderRadius', v)}
          min={0}
          max={32}
          unit="px"
        />
      </SectionCard>

      <SectionCard title="Button" description="Customize button dimensions.">
        <RangeSlider
          id="button-width"
          label="Button Width"
          value={style.buttonWidth}
          onChange={(v) => updateStyle('buttonWidth', v)}
          min={50}
          max={100}
          unit="%"
        />
        <RangeSlider
          id="button-height"
          label="Button Height"
          value={style.buttonHeight}
          onChange={(v) => updateStyle('buttonHeight', v)}
          min={32}
          max={64}
          unit="px"
        />
      </SectionCard>

      <SectionCard title="Ratings" description="Colors for rating indicators.">
        <div className="grid gap-5 sm:grid-cols-2">
          <ColorPicker
            id="selected-rating-color"
            label="Selected Rating Color"
            value={style.selectedRatingColor}
            onChange={(v) => updateStyle('selectedRatingColor', v)}
          />
          <ColorPicker
            id="unselected-rating-color"
            label="Unselected Rating Color"
            value={style.unselectedRatingColor}
            onChange={(v) => updateStyle('unselectedRatingColor', v)}
          />
        </div>
      </SectionCard>
    </div>
  );
}
