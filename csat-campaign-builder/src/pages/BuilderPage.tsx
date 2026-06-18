import { useCampaign } from '../context/CampaignContext';
import { Button } from '../components/common/Button';
import { TabButton } from '../components/common/TabButton';
import { FeedbackForm, InitialFeedbackForm, ThankYouForm } from '../components/content';
import { StylingPanel } from '../components/styling/StylingPanel';
import { PhonePreview } from '../components/preview/PhonePreview';

function ContentIcon() {
  return (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
    </svg>
  );
}

function StylingIcon() {
  return (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
    </svg>
  );
}

interface BuilderPageProps {
  onReset: () => void;
}

export function BuilderPage({ onReset }: BuilderPageProps) {
  const { mainTab, setMainTab } = useCampaign();

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-sm">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-900">CSAT Campaign Builder</h1>
              <p className="hidden text-xs text-slate-500 sm:block">
                Configure your customer satisfaction popup
              </p>
            </div>
          </div>
          <Button variant="secondary" size="sm" onClick={onReset}>
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Reset to Default
          </Button>
        </div>
      </header>

      <div className="mx-auto max-w-[1600px] px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row">
          {/* Left Panel - Navigation */}
          <aside className="lg:w-56 lg:shrink-0">
            <nav className="rounded-xl border border-slate-200 bg-white p-2 shadow-sm lg:sticky lg:top-24">
              <div className="flex gap-1 lg:flex-col">
                <TabButton
                  active={mainTab === 'content'}
                  onClick={() => setMainTab('content')}
                  icon={<ContentIcon />}
                  vertical
                >
                  Content
                </TabButton>
                <TabButton
                  active={mainTab === 'styling'}
                  onClick={() => setMainTab('styling')}
                  icon={<StylingIcon />}
                  vertical
                >
                  Styling
                </TabButton>
              </div>
            </nav>

            {/* Mobile tab indicator */}
            <div className="mt-4 rounded-lg bg-indigo-50 px-4 py-3 lg:hidden">
              <p className="text-xs font-medium text-indigo-700">
                Editing: {mainTab === 'content' ? 'Content' : 'Styling'}
              </p>
            </div>
          </aside>

          {/* Middle Panel - Configuration Form */}
          <main className="min-w-0 flex-1">
            <div className="space-y-5">
              {mainTab === 'content' ? (
                <>
                  <InitialFeedbackForm />
                  <FeedbackForm />
                  <ThankYouForm />
                </>
              ) : (
                <StylingPanel />
              )}
            </div>
          </main>

          {/* Right Panel - Preview */}
          <aside className="lg:w-80 lg:shrink-0">
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm lg:sticky lg:top-24">
              <div className="mb-4 text-center">
                <h2 className="text-sm font-semibold text-slate-900">Live Preview</h2>
                <p className="text-xs text-slate-500">Changes reflect instantly</p>
              </div>
              <PhonePreview />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
