import { CampaignProvider, useCampaign } from './context/CampaignContext';
import { useToast } from './hooks/useLocalStorage';
import { BuilderPage } from './pages/BuilderPage';
import { Toast } from './components/common/Toast';

function AppContent() {
  const { resetToDefault } = useCampaign();
  const { message, showToast, dismiss } = useToast();

  const handleReset = () => {
    resetToDefault();
    showToast('Campaign reset to default settings');
  };

  return (
    <>
      <BuilderPage onReset={handleReset} />
      <Toast message={message} onDismiss={dismiss} />
    </>
  );
}

function App() {
  return (
    <CampaignProvider>
      <AppContent />
    </CampaignProvider>
  );
}

export default App;
