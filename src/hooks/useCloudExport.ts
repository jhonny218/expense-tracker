'use client';

import { useState, useCallback, useEffect } from 'react';
import {
  CloudIntegration,
  ExportHistoryItem,
  ScheduledExport,
  ShareLink,
  CLOUD_PROVIDERS,
  CloudProvider,
  ExportFormat,
  ScheduleFrequency,
  ExportTemplateType,
} from '@/types';

const STORAGE_KEY_INTEGRATIONS = 'cloud-integrations';
const STORAGE_KEY_HISTORY = 'export-history';
const STORAGE_KEY_SCHEDULES = 'scheduled-exports';
const STORAGE_KEY_SHARES = 'share-links';

// Generate a simple unique ID
const generateId = () =>
  `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

// Mock delay for simulating API calls
const mockDelay = (ms: number) =>
  new Promise((resolve) => setTimeout(resolve, ms));

export function useCloudExport() {
  const [integrations, setIntegrations] = useState<CloudIntegration[]>(() => {
    if (typeof window === 'undefined') return CLOUD_PROVIDERS;
    try {
      const saved = localStorage.getItem(STORAGE_KEY_INTEGRATIONS);
      if (saved) {
        const parsed = JSON.parse(saved) as unknown;
        if (Array.isArray(parsed)) {
          const parsedArr = parsed as Array<Record<string, unknown>>;
          return CLOUD_PROVIDERS.map((p) => {
            const found = parsedArr.find((s) => {
              const sid = (s as Record<string, unknown>).id;
              return typeof sid === 'string' && sid === p.id;
            });
            return {
              ...p,
              ...(found as Partial<CloudIntegration> | undefined),
            };
          });
        }
      }
    } catch (e) {
      console.error('Failed to load integrations from storage:', e);
    }
    return CLOUD_PROVIDERS;
  });

  const [history, setHistory] = useState<ExportHistoryItem[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const saved = localStorage.getItem(STORAGE_KEY_HISTORY);
      if (saved) {
        const parsed = JSON.parse(saved) as unknown;
        if (Array.isArray(parsed)) {
          const parsedArr = parsed as Array<Record<string, unknown>>;
          return parsedArr.map((item) => ({
            ...item,
            timestamp: new Date(String(item.timestamp)),
          })) as unknown as ExportHistoryItem[];
        }
      }
    } catch (e) {
      console.error('Failed to load history from storage:', e);
    }
    return [];
  });

  const [schedules, setSchedules] = useState<ScheduledExport[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const saved = localStorage.getItem(STORAGE_KEY_SCHEDULES);
      if (saved) {
        const parsed = JSON.parse(saved) as unknown;
        if (Array.isArray(parsed)) {
          const parsedArr = parsed as Array<Record<string, unknown>>;
          return parsedArr.map((item) => ({
            ...item,
            nextRun: new Date(String(item.nextRun)),
            lastRun: item.lastRun ? new Date(String(item.lastRun)) : undefined,
          })) as unknown as ScheduledExport[];
        }
      }
    } catch (e) {
      console.error('Failed to load schedules from storage:', e);
    }
    return [];
  });

  const [shareLinks, setShareLinks] = useState<ShareLink[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const saved = localStorage.getItem(STORAGE_KEY_SHARES);
      if (saved) {
        const parsed = JSON.parse(saved) as unknown;
        if (Array.isArray(parsed)) {
          const parsedArr = parsed as Array<Record<string, unknown>>;
          return parsedArr.map((item) => ({
            ...item,
            createdAt: new Date(String(item.createdAt)),
            expiresAt: item.expiresAt ? new Date(String(item.expiresAt)) : undefined,
          })) as unknown as ShareLink[];
        }
      }
    } catch (e) {
      console.error('Failed to load shares from storage:', e);
    }
    return [];
  });
  const [isLoading, setIsLoading] = useState(false);
  const [syncStatus, setSyncStatus] = useState<
    'idle' | 'syncing' | 'success' | 'error'
  >('idle');

  // Initial load from localStorage happens in the state initializers above.

  // Save to localStorage
  useEffect(() => {
    if (typeof window === 'undefined') return;
    localStorage.setItem(STORAGE_KEY_INTEGRATIONS, JSON.stringify(integrations));
  }, [integrations]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    localStorage.setItem(STORAGE_KEY_HISTORY, JSON.stringify(history));
  }, [history]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    localStorage.setItem(STORAGE_KEY_SCHEDULES, JSON.stringify(schedules));
  }, [schedules]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    localStorage.setItem(STORAGE_KEY_SHARES, JSON.stringify(shareLinks));
  }, [shareLinks]);

  // Connect to a cloud provider (simulated)
  const connectProvider = useCallback(
    async (providerId: CloudProvider, email: string) => {
      setIsLoading(true);
      setSyncStatus('syncing');

      await mockDelay(1500); // Simulate OAuth flow

      setIntegrations((prev) =>
        prev.map((p) =>
          p.id === providerId
            ? {
                ...p,
                connected: true,
                email,
                lastSync: new Date(),
                storageUsed: Math.floor(Math.random() * 5000),
                storageTotal: 15000,
              }
            : p
        )
      );

      setSyncStatus('success');
      setIsLoading(false);

      setTimeout(() => setSyncStatus('idle'), 2000);
    },
    []
  );

  // Disconnect from a cloud provider
  const disconnectProvider = useCallback(async (providerId: CloudProvider) => {
    setIsLoading(true);
    await mockDelay(500);

    setIntegrations((prev) =>
      prev.map((p) =>
        p.id === providerId
          ? {
              ...p,
              connected: false,
              email: undefined,
              lastSync: undefined,
              storageUsed: undefined,
              storageTotal: undefined,
            }
          : p
      )
    );

    setIsLoading(false);
  }, []);

  // Export to cloud provider
  const exportToCloud = useCallback(
    async (
      providerId: CloudProvider | 'email' | 'local',
      format: ExportFormat,
      recordCount: number,
      fileName: string
    ) => {
      setIsLoading(true);
      setSyncStatus('syncing');

      await mockDelay(2000); // Simulate upload

      const historyItem: ExportHistoryItem = {
        id: generateId(),
        timestamp: new Date(),
        format,
        destination: providerId,
        recordCount,
        fileSize: `${(recordCount * 0.15).toFixed(1)} KB`,
        fileName,
        status: 'completed',
        downloadUrl: `https://example.com/exports/${generateId()}`,
      };

      setHistory((prev) => [historyItem, ...prev.slice(0, 49)]); // Keep last 50

      if (providerId !== 'local' && providerId !== 'email') {
        setIntegrations((prev) =>
          prev.map((p) =>
            p.id === providerId ? { ...p, lastSync: new Date() } : p
          )
        );
      }

      setSyncStatus('success');
      setIsLoading(false);

      setTimeout(() => setSyncStatus('idle'), 2000);

      return historyItem;
    },
    []
  );

  // Send export via email
  const sendExportEmail = useCallback(
    async (
      email: string,
      format: ExportFormat,
      recordCount: number,
      fileName: string
    ) => {
      setIsLoading(true);
      await mockDelay(1500);

      const historyItem: ExportHistoryItem = {
        id: generateId(),
        timestamp: new Date(),
        format,
        destination: 'email',
        recordCount,
        fileSize: `${(recordCount * 0.15).toFixed(1)} KB`,
        fileName,
        status: 'completed',
        sharedWith: [email],
      };

      setHistory((prev) => [historyItem, ...prev.slice(0, 49)]);
      setIsLoading(false);

      return historyItem;
    },
    []
  );

  // Create a share link
  const createShareLink = useCallback(
    async (
      expiresInDays?: number,
      password?: boolean,
      allowDownload: boolean = true
    ) => {
      setIsLoading(true);
      await mockDelay(800);

      const shareLink: ShareLink = {
        id: generateId(),
        url: `https://delgon.app/share/${generateId().slice(0, 12)}`,
        createdAt: new Date(),
        expiresAt: expiresInDays
          ? new Date(Date.now() + expiresInDays * 24 * 60 * 60 * 1000)
          : undefined,
        accessCount: 0,
        password,
        allowDownload,
      };

      setShareLinks((prev) => [shareLink, ...prev]);
      setIsLoading(false);

      return shareLink;
    },
    []
  );

  // Delete a share link
  const deleteShareLink = useCallback((linkId: string) => {
    setShareLinks((prev) => prev.filter((l) => l.id !== linkId));
  }, []);

  // Create a scheduled export
  const createScheduledExport = useCallback(
    async (config: {
      name: string;
      frequency: ScheduleFrequency;
      destination: CloudProvider | 'email';
      format: ExportFormat;
      template?: ExportTemplateType;
      recipients?: string[];
    }) => {
      setIsLoading(true);
      await mockDelay(500);

      const getNextRun = (frequency: ScheduleFrequency): Date => {
        const now = new Date();
        switch (frequency) {
          case 'daily':
            return new Date(now.setDate(now.getDate() + 1));
          case 'weekly':
            return new Date(now.setDate(now.getDate() + 7));
          case 'monthly':
            return new Date(now.setMonth(now.getMonth() + 1));
          case 'quarterly':
            return new Date(now.setMonth(now.getMonth() + 3));
        }
      };

      const schedule: ScheduledExport = {
        id: generateId(),
        name: config.name,
        frequency: config.frequency,
        nextRun: getNextRun(config.frequency),
        destination: config.destination,
        format: config.format,
        template: config.template,
        enabled: true,
        recipients: config.recipients,
      };

      setSchedules((prev) => [...prev, schedule]);
      setIsLoading(false);

      return schedule;
    },
    []
  );

  // Toggle scheduled export
  const toggleScheduledExport = useCallback((scheduleId: string) => {
    setSchedules((prev) =>
      prev.map((s) => (s.id === scheduleId ? { ...s, enabled: !s.enabled } : s))
    );
  }, []);

  // Delete scheduled export
  const deleteScheduledExport = useCallback((scheduleId: string) => {
    setSchedules((prev) => prev.filter((s) => s.id !== scheduleId));
  }, []);

  // Clear export history
  const clearHistory = useCallback(() => {
    setHistory([]);
  }, []);

  // Get connected providers
  const connectedProviders = integrations.filter((p) => p.connected);

  return {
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
  };
}
