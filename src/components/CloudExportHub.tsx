'use client';

import { useState, useMemo } from 'react';
import { Expense, EXPORT_TEMPLATES, CLOUD_PROVIDERS } from '@/types';
import { useCloudExport } from '@/hooks';

interface CloudExportHubProps {
  isOpen: boolean;
  onClose: () => void;
  expenses: Expense[];
}

type TabType =
  | 'quick'
  | 'integrations'
  | 'share'
  | 'templates'
  | 'schedule'
  | 'history';

// Cloud provider icons as SVG components
const ProviderIcon = ({ provider }: { provider: string }) => {
  switch (provider) {
    case 'google-drive':
      return (
        <svg viewBox="0 0 87.3 78" className="w-6 h-6">
          <path
            d="m6.6 66.85 3.85 6.65c.8 1.4 1.95 2.5 3.3 3.3l13.75-23.8h-27.5c0 1.55.4 3.1 1.2 4.5z"
            fill="#0066da"
          />
          <path
            d="m43.65 25-13.75-23.8c-1.35.8-2.5 1.9-3.3 3.3l-25.4 44a9.06 9.06 0 0 0 -1.2 4.5h27.5z"
            fill="#00ac47"
          />
          <path
            d="m73.55 76.8c1.35-.8 2.5-1.9 3.3-3.3l1.6-2.75 7.65-13.25c.8-1.4 1.2-2.95 1.2-4.5h-27.502l5.852 11.5z"
            fill="#ea4335"
          />
          <path
            d="m43.65 25 13.75-23.8c-1.35-.8-2.9-1.2-4.5-1.2h-18.5c-1.6 0-3.15.45-4.5 1.2z"
            fill="#00832d"
          />
          <path
            d="m59.8 53h-32.3l-13.75 23.8c1.35.8 2.9 1.2 4.5 1.2h50.8c1.6 0 3.15-.45 4.5-1.2z"
            fill="#2684fc"
          />
          <path
            d="m73.4 26.5-12.7-22c-.8-1.4-1.95-2.5-3.3-3.3l-13.75 23.8 16.15 28h27.45c0-1.55-.4-3.1-1.2-4.5z"
            fill="#ffba00"
          />
        </svg>
      );
    case 'dropbox':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="#0061FF">
          <path d="M12 6.134L6 9.804l6 3.67 6-3.67-6-3.67zM6 14.804l6 3.67 6-3.67-6-3.67-6 3.67zM6 9.134l-6 3.67 6 3.67 6-3.67-6-3.67zM18 9.134l-6 3.67 6 3.67 6-3.67-6-3.67z" />
        </svg>
      );
    case 'onedrive':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6">
          <path
            fill="#0364B8"
            d="M10.5 14.5l2-3.5 4.5 2.5-2 3.5z"
          />
          <path
            fill="#0078D4"
            d="M6 18l4.5-3.5 2 3.5H6zM14 18l-1.5-3.5 4.5-2.5 3 6H14z"
          />
          <path
            fill="#1490DF"
            d="M9 10l3.5 1 2-3.5L12 6l-3 4z"
          />
          <path
            fill="#28A8EA"
            d="M3 15l3-5 3 2-3 5-3-2z"
          />
        </svg>
      );
    case 'google-sheets':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6">
          <path fill="#0F9D58" d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6z" />
          <path fill="#87CEAC" d="M14 2v6h6l-6-6z" />
          <path fill="#fff" d="M8 12h8v1.5H8zm0 3h8v1.5H8zm0-6h4v1.5H8z" />
        </svg>
      );
    case 'notion':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6">
          <path
            fill="currentColor"
            d="M4.459 4.208c.746.606 1.026.56 2.428.466l13.215-.793c.28 0 .047-.28-.046-.326L17.86 2.21c-.42-.326-.98-.7-2.055-.607l-12.8.98c-.467.047-.56.28-.374.466l1.828 1.16zm.793 3.358v13.934c0 .746.373 1.026 1.214.98l14.523-.84c.84-.047.933-.56.933-1.166V6.63c0-.606-.233-.933-.746-.886l-15.177.886c-.56.047-.747.327-.747.933zm14.337.7c.093.42 0 .84-.42.886l-.7.14v10.264c-.606.327-1.166.514-1.633.514-.746 0-.933-.234-1.493-.933l-4.574-7.186v6.953l1.446.327s0 .84-1.166.84l-3.218.186c-.094-.186 0-.653.327-.746l.84-.233V9.854L7.822 9.76c-.094-.42.14-1.026.793-1.073l3.452-.233 4.76 7.28V9.16l-1.213-.14c-.093-.514.28-.886.747-.933l3.218-.186zm-13.87-5.63l12.847-.98c1.54-.14 1.96-.047 2.94.653l4.059 2.846c.653.467.886.747.886 1.307v14.28c0 1.12-.42 1.773-1.867 1.866L7.542 23.34c-1.073.046-1.587-.094-2.147-.793l-3.265-4.24c-.7-.933-.98-1.633-.98-2.426V5.89c0-1.12.42-2.006 1.633-2.1l13.215-.793z"
          />
        </svg>
      );
    case 'airtable':
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6">
          <path fill="#FCB400" d="M11.992 2L2 6.5v11l9.992 4.5L22 17.5v-11L11.992 2z" />
          <path fill="#18BFFF" d="M12 12.5L2 8v9l10 4.5V12.5z" />
          <path fill="#F82B60" d="M12 12.5l10-4.5v9l-10 4.5V12.5z" />
          <path fill="#fff" opacity="0.25" d="M12 12.5V2L2 6.5l10 6z" />
        </svg>
      );
    default:
      return (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
        </svg>
      );
  }
};

// QR Code generator (simplified SVG-based)
const QRCodeDisplay = ({ url }: { url: string }) => {
  // Generate a simple pattern based on URL hash
  const pattern = useMemo(() => {
    let hash = 0;
    for (let i = 0; i < url.length; i++) {
      const char = url.charCodeAt(i);
      hash = (hash << 5) - hash + char;
      hash = hash & hash;
    }
    // Create a small deterministic PRNG based on the hash so the memo is pure
    let seed = hash >>> 0;
    const rng = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };

    const modules: boolean[] = [];
    for (let i = 0; i < 441; i++) {
      modules.push(((hash >> (i % 32)) & 1) || rng() > 0.6);
    }
    return modules;
  }, [url]);

  return (
    <div className="bg-white p-4 rounded-lg inline-block">
      <svg viewBox="0 0 210 210" className="w-40 h-40">
        {/* QR Code border/quiet zone */}
        <rect width="210" height="210" fill="white" />
        {/* Position patterns (corners) */}
        <g fill="black">
          {/* Top-left */}
          <rect x="10" y="10" width="70" height="70" />
          <rect x="20" y="20" width="50" height="50" fill="white" />
          <rect x="30" y="30" width="30" height="30" />
          {/* Top-right */}
          <rect x="130" y="10" width="70" height="70" />
          <rect x="140" y="20" width="50" height="50" fill="white" />
          <rect x="150" y="30" width="30" height="30" />
          {/* Bottom-left */}
          <rect x="10" y="130" width="70" height="70" />
          <rect x="20" y="140" width="50" height="50" fill="white" />
          <rect x="30" y="150" width="30" height="30" />
        </g>
        {/* Data modules (simplified pattern) */}
        {pattern.map((filled, i) => {
          const x = (i % 21) * 10;
          const y = Math.floor(i / 21) * 10;
          // Skip position pattern areas
          if (
            (x < 80 && y < 80) ||
            (x > 120 && y < 80) ||
            (x < 80 && y > 120)
          )
            return null;
          return filled ? (
            <rect key={i} x={x} y={y} width="9" height="9" fill="black" />
          ) : null;
        })}
      </svg>
    </div>
  );
};

// Sync status indicator
const SyncIndicator = ({
  status,
}: {
  status: 'idle' | 'syncing' | 'success' | 'error';
}) => {
  if (status === 'idle') return null;

  return (
    <div
      className={`fixed bottom-4 right-4 px-4 py-2 rounded-full flex items-center gap-2 shadow-lg transition-all ${
        status === 'syncing'
          ? 'bg-blue-500 text-white'
          : status === 'success'
            ? 'bg-green-500 text-white'
            : 'bg-red-500 text-white'
      }`}
    >
      {status === 'syncing' && (
        <>
          <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
          <span className="text-sm font-medium">Syncing...</span>
        </>
      )}
      {status === 'success' && (
        <>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          <span className="text-sm font-medium">Synced!</span>
        </>
      )}
      {status === 'error' && (
        <>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
          <span className="text-sm font-medium">Sync failed</span>
        </>
      )}
    </div>
  );
};

export function CloudExportHub({
  isOpen,
  onClose,
  expenses,
}: CloudExportHubProps) {
  const [activeTab, setActiveTab] = useState<TabType>('quick');
  const [emailInput, setEmailInput] = useState('');
  const [connectingProvider, setConnectingProvider] = useState<string | null>(null);
  const [connectEmail, setConnectEmail] = useState('');
  const [showConnectModal, setShowConnectModal] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [scheduleForm, setScheduleForm] = useState({
    name: '',
    frequency: 'weekly' as 'daily' | 'weekly' | 'monthly' | 'quarterly',
    destination: '' as string,
    format: 'csv' as 'csv' | 'json' | 'pdf' | 'xlsx',
    recipients: '',
  });
  const [shareSettings, setShareSettings] = useState({
    expiresInDays: 7,
    password: false,
    allowDownload: true,
  });
  const [generatedShare, setGeneratedShare] = useState<{
    url: string;
    id: string;
  } | null>(null);

  const {
    integrations,
    history,
    schedules,
    shareLinks,
    isLoading,
    syncStatus,
    connectedProviders,
    connectProvider,
    disconnectProvider,
    exportToCloud,
    sendExportEmail,
    createShareLink,
    deleteShareLink,
    createScheduledExport,
    toggleScheduledExport,
    deleteScheduledExport,
    clearHistory,
  } = useCloudExport();

  if (!isOpen) return null;

  const tabs: { id: TabType; label: string; icon: React.ReactNode }[] = [
    {
      id: 'quick',
      label: 'Quick Export',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
    },
    {
      id: 'integrations',
      label: 'Integrations',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
        </svg>
      ),
    },
    {
      id: 'share',
      label: 'Share',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
        </svg>
      ),
    },
    {
      id: 'templates',
      label: 'Templates',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
        </svg>
      ),
    },
    {
      id: 'schedule',
      label: 'Schedule',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      id: 'history',
      label: 'History',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
  ];

  const handleQuickExport = async (
    destination: 'google-drive' | 'dropbox' | 'onedrive' | 'local'
  ) => {
    const fileName = `expenses-${new Date().toISOString().split('T')[0]}.csv`;
    await exportToCloud(destination, 'csv', expenses.length, fileName);
  };

  const handleEmailExport = async () => {
    if (!emailInput || !emailInput.includes('@')) return;
    const fileName = `expenses-${new Date().toISOString().split('T')[0]}.csv`;
    await sendExportEmail(emailInput, 'csv', expenses.length, fileName);
    setEmailInput('');
  };

  const handleConnect = async () => {
    if (!connectingProvider || !connectEmail) return;
    await connectProvider(
      connectingProvider as 'google-drive' | 'dropbox' | 'onedrive' | 'google-sheets' | 'notion' | 'airtable',
      connectEmail
    );
    setShowConnectModal(false);
    setConnectingProvider(null);
    setConnectEmail('');
  };

  const handleCreateShare = async () => {
    const share = await createShareLink(
      shareSettings.expiresInDays,
      shareSettings.password,
      shareSettings.allowDownload
    );
    setGeneratedShare({ url: share.url, id: share.id });
  };

  const handleCreateSchedule = async () => {
    if (!scheduleForm.name || !scheduleForm.destination) return;
    await createScheduledExport({
      name: scheduleForm.name,
      frequency: scheduleForm.frequency,
      destination: scheduleForm.destination as 'google-drive' | 'dropbox' | 'onedrive' | 'google-sheets' | 'notion' | 'airtable' | 'email',
      format: scheduleForm.format,
      recipients: scheduleForm.recipients
        ? scheduleForm.recipients.split(',').map((e) => e.trim())
        : undefined,
    });
    setScheduleForm({
      name: '',
      frequency: 'weekly',
      destination: '',
      format: 'csv',
      recipients: '',
    });
  };

  const handleTemplateExport = async (templateId: string) => {
    const template = EXPORT_TEMPLATES.find((t) => t.id === templateId);
    if (!template) return;
    const fileName = `${template.name.toLowerCase().replace(/\s+/g, '-')}-${new Date().toISOString().split('T')[0]}.${template.format}`;
    await exportToCloud('local', template.format, expenses.length, fileName);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Hub Panel */}
      <div className="absolute inset-y-0 right-0 w-full max-w-4xl bg-white shadow-2xl flex flex-col animate-slide-in-right">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-indigo-600 to-purple-600">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/20 rounded-lg">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
              </svg>
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Export Hub</h2>
              <p className="text-sm text-white/80">
                {expenses.length} expenses ready to export
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/20 rounded-lg transition-colors"
          >
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-gray-200 bg-gray-50 px-4 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                activeTab === tab.id
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {/* Quick Export Tab */}
          {activeTab === 'quick' && (
            <div className="space-y-6">
              {/* Connected Services Quick Actions */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  One-Click Export
                </h3>
                {connectedProviders.length > 0 ? (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {connectedProviders.map((provider) => (
                      <button
                        key={provider.id}
                        onClick={() => handleQuickExport(provider.id as 'google-drive' | 'dropbox' | 'onedrive')}
                        disabled={isLoading}
                        className="flex flex-col items-center gap-3 p-4 rounded-xl border-2 border-gray-200 hover:border-indigo-500 hover:bg-indigo-50 transition-all group disabled:opacity-50"
                      >
                        <div className="p-3 bg-gray-100 rounded-xl group-hover:bg-indigo-100 transition-colors">
                          <ProviderIcon provider={provider.id} />
                        </div>
                        <div className="text-center">
                          <p className="font-medium text-gray-900">
                            {provider.name}
                          </p>
                          <p className="text-xs text-gray-500">
                            {provider.email}
                          </p>
                        </div>
                      </button>
                    ))}
                    {/* Local Download */}
                    <button
                      onClick={() => handleQuickExport('local')}
                      disabled={isLoading}
                      className="flex flex-col items-center gap-3 p-4 rounded-xl border-2 border-gray-200 hover:border-green-500 hover:bg-green-50 transition-all group disabled:opacity-50"
                    >
                      <div className="p-3 bg-gray-100 rounded-xl group-hover:bg-green-100 transition-colors">
                        <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                        </svg>
                      </div>
                      <div className="text-center">
                        <p className="font-medium text-gray-900">Download</p>
                        <p className="text-xs text-gray-500">Save locally</p>
                      </div>
                    </button>
                  </div>
                ) : (
                  <div className="text-center py-8 bg-gray-50 rounded-xl">
                    <svg className="w-12 h-12 text-gray-400 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                    </svg>
                    <p className="text-gray-600 mb-2">
                      No cloud services connected
                    </p>
                    <button
                      onClick={() => setActiveTab('integrations')}
                      className="text-indigo-600 hover:text-indigo-700 font-medium"
                    >
                      Connect a service
                    </button>
                  </div>
                )}
              </div>

              {/* Email Export */}
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  Send via Email
                </h3>
                <div className="flex gap-3">
                  <input
                    type="email"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="Enter recipient email"
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                  <button
                    onClick={handleEmailExport}
                    disabled={isLoading || !emailInput}
                    className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors disabled:opacity-50"
                  >
                    {isLoading ? 'Sending...' : 'Send'}
                  </button>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-white border border-gray-200 rounded-xl p-4 text-center">
                  <p className="text-3xl font-bold text-gray-900">
                    {expenses.length}
                  </p>
                  <p className="text-sm text-gray-500">Records</p>
                </div>
                <div className="bg-white border border-gray-200 rounded-xl p-4 text-center">
                  <p className="text-3xl font-bold text-gray-900">
                    {connectedProviders.length}
                  </p>
                  <p className="text-sm text-gray-500">Connections</p>
                </div>
                <div className="bg-white border border-gray-200 rounded-xl p-4 text-center">
                  <p className="text-3xl font-bold text-gray-900">
                    {history.length}
                  </p>
                  <p className="text-sm text-gray-500">Exports</p>
                </div>
              </div>
            </div>
          )}

          {/* Integrations Tab */}
          {activeTab === 'integrations' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Cloud Services
                </h3>
                <p className="text-gray-500 mb-4">
                  Connect your cloud storage for seamless exports
                </p>
              </div>

              <div className="grid gap-4">
                {integrations.map((provider) => (
                  <div
                    key={provider.id}
                    className={`flex items-center justify-between p-4 rounded-xl border-2 transition-all ${
                      provider.connected
                        ? 'border-green-200 bg-green-50'
                        : 'border-gray-200 bg-white hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`p-3 rounded-xl ${provider.connected ? 'bg-green-100' : 'bg-gray-100'}`}
                      >
                        <ProviderIcon provider={provider.id} />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">
                          {provider.name}
                        </p>
                        {provider.connected ? (
                          <div className="flex items-center gap-2">
                            <span className="inline-flex items-center gap-1 text-sm text-green-600">
                              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                              Connected
                            </span>
                            {provider.email && (
                              <span className="text-sm text-gray-500">
                                ({provider.email})
                              </span>
                            )}
                          </div>
                        ) : (
                          <p className="text-sm text-gray-500">Not connected</p>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {provider.connected ? (
                        <>
                          {provider.lastSync && (
                            <span className="text-xs text-gray-500">
                              Last sync:{' '}
                              {new Date(provider.lastSync).toLocaleDateString()}
                            </span>
                          )}
                          <button
                            onClick={() => disconnectProvider(provider.id)}
                            disabled={isLoading}
                            className="px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors font-medium"
                          >
                            Disconnect
                          </button>
                        </>
                      ) : (
                        <button
                          onClick={() => {
                            setConnectingProvider(provider.id);
                            setShowConnectModal(true);
                          }}
                          disabled={isLoading}
                          className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors font-medium"
                        >
                          Connect
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Sync Status Banner */}
              {connectedProviders.length > 0 && (
                <div className="bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl p-4 text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">
                        {connectedProviders.length} service
                        {connectedProviders.length > 1 ? 's' : ''} connected
                      </p>
                      <p className="text-sm text-white/80">
                        Your data is backed up automatically
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
                      <span className="text-sm">All synced</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Share Tab */}
          {activeTab === 'share' && (
            <div className="space-y-6">
              {/* Create Share Link */}
              <div className="bg-white border border-gray-200 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Create Shareable Link
                </h3>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Link Expiration
                    </label>
                    <select
                      value={shareSettings.expiresInDays}
                      onChange={(e) =>
                        setShareSettings((prev) => ({
                          ...prev,
                          expiresInDays: Number(e.target.value),
                        }))
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value={1}>1 day</option>
                      <option value={7}>7 days</option>
                      <option value={30}>30 days</option>
                      <option value={0}>Never expires</option>
                    </select>
                  </div>

                  <div className="flex items-center gap-4">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={shareSettings.password}
                        onChange={(e) =>
                          setShareSettings((prev) => ({
                            ...prev,
                            password: e.target.checked,
                          }))
                        }
                        className="w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500"
                      />
                      <span className="text-sm text-gray-700">
                        Password protect
                      </span>
                    </label>

                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={shareSettings.allowDownload}
                        onChange={(e) =>
                          setShareSettings((prev) => ({
                            ...prev,
                            allowDownload: e.target.checked,
                          }))
                        }
                        className="w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500"
                      />
                      <span className="text-sm text-gray-700">
                        Allow download
                      </span>
                    </label>
                  </div>

                  <button
                    onClick={handleCreateShare}
                    disabled={isLoading}
                    className="w-full px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg transition-colors disabled:opacity-50"
                  >
                    {isLoading ? 'Creating...' : 'Generate Share Link'}
                  </button>
                </div>

                {/* Generated Link */}
                {generatedShare && (
                  <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-xl">
                    <p className="text-sm font-medium text-green-800 mb-2">
                      Link created successfully!
                    </p>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={generatedShare.url}
                        readOnly
                        className="flex-1 px-3 py-2 bg-white border border-green-300 rounded-lg text-sm"
                      />
                      <button
                        onClick={() => copyToClipboard(generatedShare.url)}
                        className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
                      >
                        Copy
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* QR Code */}
              {generatedShare && (
                <div className="bg-white border border-gray-200 rounded-xl p-6 text-center">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Scan to Access
                  </h3>
                  <div className="inline-block">
                    <QRCodeDisplay url={generatedShare.url} />
                  </div>
                  <p className="text-sm text-gray-500 mt-4">
                    Scan this QR code to access the shared data
                  </p>
                </div>
              )}

              {/* Active Share Links */}
              {shareLinks.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Active Links
                  </h3>
                  <div className="space-y-3">
                    {shareLinks.map((link) => (
                      <div
                        key={link.id}
                        className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-xl"
                      >
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-indigo-100 rounded-lg">
                            <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                            </svg>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-900 truncate max-w-xs">
                              {link.url}
                            </p>
                            <div className="flex items-center gap-2 text-xs text-gray-500">
                              <span>{link.accessCount} views</span>
                              {link.expiresAt && (
                                <>
                                  <span>|</span>
                                  <span>
                                    Expires:{' '}
                                    {new Date(
                                      link.expiresAt
                                    ).toLocaleDateString()}
                                  </span>
                                </>
                              )}
                              {link.password && (
                                <>
                                  <span>|</span>
                                  <span className="flex items-center gap-1">
                                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                      <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                                    </svg>
                                    Protected
                                  </span>
                                </>
                              )}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => copyToClipboard(link.url)}
                            className="p-2 text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                            </svg>
                          </button>
                          <button
                            onClick={() => deleteShareLink(link.id)}
                            className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Social Share */}
              <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Share to Apps
                </h3>
                <div className="flex flex-wrap gap-3">
                  {[
                    { name: 'Slack', color: 'bg-purple-600' },
                    { name: 'Teams', color: 'bg-blue-600' },
                    { name: 'WhatsApp', color: 'bg-green-600' },
                    { name: 'Telegram', color: 'bg-sky-500' },
                  ].map((app) => (
                    <button
                      key={app.name}
                      className={`px-4 py-2 ${app.color} text-white rounded-lg font-medium hover:opacity-90 transition-opacity`}
                    >
                      {app.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Templates Tab */}
          {activeTab === 'templates' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Export Templates
                </h3>
                <p className="text-gray-500 mb-4">
                  Pre-configured exports for common use cases
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {EXPORT_TEMPLATES.map((template) => (
                  <div
                    key={template.id}
                    className={`relative p-5 rounded-xl border-2 transition-all cursor-pointer ${
                      selectedTemplate === template.id
                        ? 'border-indigo-500 bg-indigo-50'
                        : 'border-gray-200 bg-white hover:border-indigo-300'
                    }`}
                    onClick={() => setSelectedTemplate(template.id)}
                  >
                    {/* Template Icon */}
                    <div
                      className={`inline-flex p-3 rounded-xl mb-3 ${
                        selectedTemplate === template.id
                          ? 'bg-indigo-100'
                          : 'bg-gray-100'
                      }`}
                    >
                      {template.icon === 'document-text' && (
                        <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                      )}
                      {template.icon === 'calendar' && (
                        <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      )}
                      {template.icon === 'chart-pie' && (
                        <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
                        </svg>
                      )}
                      {template.icon === 'presentation-chart' && (
                        <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 13v-1m4 1v-3m4 3V8M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
                        </svg>
                      )}
                      {template.icon === 'adjustments' && (
                        <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                        </svg>
                      )}
                    </div>

                    {/* Template Info */}
                    <h4 className="font-semibold text-gray-900 mb-1">
                      {template.name}
                    </h4>
                    <p className="text-sm text-gray-500 mb-3">
                      {template.description}
                    </p>

                    {/* Template Meta */}
                    <div className="flex items-center gap-2 text-xs">
                      <span className="px-2 py-1 bg-gray-100 rounded-full text-gray-600 uppercase">
                        {template.format}
                      </span>
                      {template.includeCharts && (
                        <span className="px-2 py-1 bg-blue-100 rounded-full text-blue-600">
                          Charts
                        </span>
                      )}
                      {template.includeSummary && (
                        <span className="px-2 py-1 bg-green-100 rounded-full text-green-600">
                          Summary
                        </span>
                      )}
                    </div>

                    {/* Selected Checkmark */}
                    {selectedTemplate === template.id && (
                      <div className="absolute top-3 right-3">
                        <svg className="w-6 h-6 text-indigo-600" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Export Button */}
              <button
                onClick={() =>
                  selectedTemplate && handleTemplateExport(selectedTemplate)
                }
                disabled={!selectedTemplate || isLoading}
                className="w-full px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading
                  ? 'Generating...'
                  : `Export with ${EXPORT_TEMPLATES.find((t) => t.id === selectedTemplate)?.name || 'Selected'} Template`}
              </button>
            </div>
          )}

          {/* Schedule Tab */}
          {activeTab === 'schedule' && (
            <div className="space-y-6">
              {/* Create Schedule */}
              <div className="bg-white border border-gray-200 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Create Automated Export
                </h3>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Schedule Name
                    </label>
                    <input
                      type="text"
                      value={scheduleForm.name}
                      onChange={(e) =>
                        setScheduleForm((prev) => ({
                          ...prev,
                          name: e.target.value,
                        }))
                      }
                      placeholder="e.g., Weekly Backup"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Frequency
                      </label>
                      <select
                        value={scheduleForm.frequency}
                        onChange={(e) =>
                          setScheduleForm((prev) => ({
                            ...prev,
                            frequency: e.target
                              .value as 'daily' | 'weekly' | 'monthly' | 'quarterly',
                          }))
                        }
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                      >
                        <option value="daily">Daily</option>
                        <option value="weekly">Weekly</option>
                        <option value="monthly">Monthly</option>
                        <option value="quarterly">Quarterly</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Format
                      </label>
                      <select
                        value={scheduleForm.format}
                        onChange={(e) =>
                          setScheduleForm((prev) => ({
                            ...prev,
                            format: e.target.value as 'csv' | 'json' | 'pdf' | 'xlsx',
                          }))
                        }
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                      >
                        <option value="csv">CSV</option>
                        <option value="json">JSON</option>
                        <option value="pdf">PDF</option>
                        <option value="xlsx">Excel</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Destination
                    </label>
                    <select
                      value={scheduleForm.destination}
                      onChange={(e) =>
                        setScheduleForm((prev) => ({
                          ...prev,
                          destination: e.target.value,
                        }))
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="">Select destination</option>
                      <option value="email">Email</option>
                      {connectedProviders.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {scheduleForm.destination === 'email' && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Recipients (comma separated)
                      </label>
                      <input
                        type="text"
                        value={scheduleForm.recipients}
                        onChange={(e) =>
                          setScheduleForm((prev) => ({
                            ...prev,
                            recipients: e.target.value,
                          }))
                        }
                        placeholder="email1@example.com, email2@example.com"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                  )}

                  <button
                    onClick={handleCreateSchedule}
                    disabled={
                      !scheduleForm.name || !scheduleForm.destination || isLoading
                    }
                    className="w-full px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg transition-colors disabled:opacity-50"
                  >
                    {isLoading ? 'Creating...' : 'Create Schedule'}
                  </button>
                </div>
              </div>

              {/* Scheduled Exports List */}
              {schedules.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Scheduled Exports
                  </h3>
                  <div className="space-y-3">
                    {schedules.map((schedule) => (
                      <div
                        key={schedule.id}
                        className={`p-4 rounded-xl border-2 transition-all ${
                          schedule.enabled
                            ? 'border-green-200 bg-green-50'
                            : 'border-gray-200 bg-gray-50'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div
                              className={`p-2 rounded-lg ${schedule.enabled ? 'bg-green-100' : 'bg-gray-200'}`}
                            >
                              <svg className={`w-5 h-5 ${schedule.enabled ? 'text-green-600' : 'text-gray-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                            </div>
                            <div>
                              <p className="font-medium text-gray-900">
                                {schedule.name}
                              </p>
                              <div className="flex items-center gap-2 text-sm text-gray-500">
                                <span className="capitalize">
                                  {schedule.frequency}
                                </span>
                                <span>|</span>
                                <span className="uppercase">
                                  {schedule.format}
                                </span>
                                <span>|</span>
                                <span>
                                  Next: {schedule.nextRun.toLocaleDateString()}
                                </span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => toggleScheduledExport(schedule.id)}
                              className={`relative w-12 h-6 rounded-full transition-colors ${
                                schedule.enabled ? 'bg-green-500' : 'bg-gray-300'
                              }`}
                            >
                              <span
                                className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${
                                  schedule.enabled
                                    ? 'translate-x-7'
                                    : 'translate-x-1'
                                }`}
                              />
                            </button>
                            <button
                              onClick={() => deleteScheduledExport(schedule.id)}
                              className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            >
                              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                              </svg>
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tips */}
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                <div className="flex gap-3">
                  <svg className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <p className="font-medium text-amber-800">Pro Tip</p>
                    <p className="text-sm text-amber-700">
                      Set up weekly email exports to keep your accountant
                      updated automatically!
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* History Tab */}
          {activeTab === 'history' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    Export History
                  </h3>
                  <p className="text-sm text-gray-500">
                    {history.length} exports recorded
                  </p>
                </div>
                {history.length > 0 && (
                  <button
                    onClick={clearHistory}
                    className="text-sm text-red-600 hover:text-red-700 font-medium"
                  >
                    Clear History
                  </button>
                )}
              </div>

              {history.length === 0 ? (
                <div className="text-center py-12 bg-gray-50 rounded-xl">
                  <svg className="w-12 h-12 text-gray-400 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p className="text-gray-600">No exports yet</p>
                  <p className="text-sm text-gray-500 mt-1">
                    Your export history will appear here
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {history.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-xl hover:border-gray-300 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className={`p-2 rounded-lg ${
                            item.status === 'completed'
                              ? 'bg-green-100'
                              : item.status === 'failed'
                                ? 'bg-red-100'
                                : 'bg-yellow-100'
                          }`}
                        >
                          {item.status === 'completed' ? (
                            <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          ) : item.status === 'failed' ? (
                            <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                          ) : (
                            <svg className="w-5 h-5 text-yellow-600 animate-spin" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                            </svg>
                          )}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">
                            {item.fileName}
                          </p>
                          <div className="flex items-center gap-2 text-sm text-gray-500">
                            <span>
                              {new Date(item.timestamp).toLocaleDateString()}{' '}
                              {new Date(item.timestamp).toLocaleTimeString()}
                            </span>
                            <span>|</span>
                            <span>{item.recordCount} records</span>
                            <span>|</span>
                            <span>{item.fileSize}</span>
                            <span>|</span>
                            <span className="capitalize">{item.destination}</span>
                          </div>
                        </div>
                      </div>
                      {item.downloadUrl && (
                        <button className="px-4 py-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors font-medium">
                          Re-download
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* Storage Stats */}
              {connectedProviders.length > 0 && (
                <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6">
                  <h4 className="font-semibold text-gray-900 mb-4">
                    Storage Overview
                  </h4>
                  <div className="space-y-4">
                    {connectedProviders
                      .filter((p) => p.storageUsed !== undefined)
                      .map((provider) => (
                        <div key={provider.id}>
                          <div className="flex items-center justify-between mb-1">
                            <div className="flex items-center gap-2">
                              <ProviderIcon provider={provider.id} />
                              <span className="text-sm font-medium text-gray-700">
                                {provider.name}
                              </span>
                            </div>
                            <span className="text-sm text-gray-500">
                              {((provider.storageUsed || 0) / 1000).toFixed(1)} /{' '}
                              {((provider.storageTotal || 0) / 1000).toFixed(0)}{' '}
                              GB
                            </span>
                          </div>
                          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-indigo-500 rounded-full"
                              style={{
                                width: `${((provider.storageUsed || 0) / (provider.storageTotal || 1)) * 100}%`,
                              }}
                            />
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 px-6 py-4 bg-gray-50">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              <span>Your data is encrypted and secure</span>
            </div>
            <button
              onClick={onClose}
              className="px-4 py-2 text-gray-700 hover:bg-gray-200 rounded-lg transition-colors font-medium"
            >
              Close
            </button>
          </div>
        </div>
      </div>

      {/* Connect Provider Modal */}
      {showConnectModal && (
        <div className="fixed inset-0 z-60 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setShowConnectModal(false)}
          />
          <div className="relative bg-white rounded-2xl shadow-2xl p-6 w-full max-w-md mx-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Connect to{' '}
              {CLOUD_PROVIDERS.find((p) => p.id === connectingProvider)?.name}
            </h3>
            <p className="text-sm text-gray-500 mb-4">
              Enter your email to simulate the OAuth connection flow.
            </p>
            <input
              type="email"
              value={connectEmail}
              onChange={(e) => setConnectEmail(e.target.value)}
              placeholder="your@email.com"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 mb-4"
            />
            <div className="flex gap-3">
              <button
                onClick={() => setShowConnectModal(false)}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleConnect}
                disabled={!connectEmail || isLoading}
                className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50"
              >
                {isLoading ? 'Connecting...' : 'Connect'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Sync Status Indicator */}
      <SyncIndicator status={syncStatus} />
    </div>
  );
}
