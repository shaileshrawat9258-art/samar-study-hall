import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { type User } from 'firebase/auth';
import { ExternalLink, FileSpreadsheet, X } from 'lucide-react';
import {
  appendRowsToSchoolSheet,
  createSchoolSpreadsheet,
  fetchSpreadsheetMeta,
  getAccessToken,
  googleSignIn,
  initAuth,
  logoutGoogleSheets,
  type ConnectedSpreadsheetMeta,
} from '../lib/googleSheets';
import {
  ADMISSION_SHEET_TAB,
  QUERY_SHEET_TAB,
  parseSpreadsheetId,
} from '../lib/school';

const SHEET_META_STORAGE_KEY = 'samar_study_hall_sheet_meta_v1';
const RECORDS_STORAGE_KEY = 'samar_study_hall_records_v1';

export interface StoredSchoolSubmission {
  id: string;
  kind: 'admission' | 'query';
  referenceId: string;
  submittedAt: string;
  summary: string;
  rowValues: string[];
  syncedToSheet: boolean;
}

interface PendingConfirmation {
  title: string;
  description: string;
  details: string[];
  confirmLabel: string;
  onConfirm: () => Promise<void>;
}

interface GoogleSheetsContextValue {
  user: User | null;
  needsAuth: boolean;
  isSigningIn: boolean;
  isSyncing: boolean;
  spreadsheet: ConnectedSpreadsheetMeta | null;
  records: StoredSchoolSubmission[];
  pendingAdmissionCount: number;
  pendingQueryCount: number;
  statusMessage: string | null;
  errorMessage: string | null;
  clearMessages: () => void;
  signIn: () => Promise<void>;
  signOut: () => Promise<void>;
  requestCreateSpreadsheet: () => void;
  requestAttachSpreadsheet: (rawUrlOrId: string) => void;
  queueSubmissionAndPromptPublish: (entry: Omit<StoredSchoolSubmission, 'id' | 'syncedToSheet'>) => StoredSchoolSubmission;
  requestSyncAllPending: (kindFilter?: 'admission' | 'query') => void;
}

const GoogleSheetsContext = createContext<GoogleSheetsContextValue | null>(null);

function loadStoredSpreadsheet(): ConnectedSpreadsheetMeta | null {
  try {
    const raw = window.localStorage.getItem(SHEET_META_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ConnectedSpreadsheetMeta;
    if (parsed && parsed.spreadsheetId) return parsed;
  } catch {
    // ignore storage errors
  }
  return null;
}

function loadStoredRecords(): StoredSchoolSubmission[] {
  try {
    const raw = window.localStorage.getItem(RECORDS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as StoredSchoolSubmission[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function GoogleSheetsProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [needsAuth, setNeedsAuth] = useState(true);
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [spreadsheet, setSpreadsheet] = useState<ConnectedSpreadsheetMeta | null>(loadStoredSpreadsheet);
  const [records, setRecords] = useState<StoredSchoolSubmission[]>(loadStoredRecords);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<PendingConfirmation | null>(null);

  useEffect(() => {
    const unsubscribe = initAuth(
      (authedUser) => {
        setUser(authedUser);
        setNeedsAuth(false);
      },
      () => {
        setUser(null);
        setNeedsAuth(true);
      }
    );
    return unsubscribe;
  }, []);

  useEffect(() => {
    try {
      if (spreadsheet) {
        window.localStorage.setItem(SHEET_META_STORAGE_KEY, JSON.stringify(spreadsheet));
      } else {
        window.localStorage.removeItem(SHEET_META_STORAGE_KEY);
      }
    } catch {
      // ignore storage failures
    }
  }, [spreadsheet]);

  useEffect(() => {
    try {
      window.localStorage.setItem(RECORDS_STORAGE_KEY, JSON.stringify(records));
    } catch {
      // ignore storage failures
    }
  }, [records]);

  const clearMessages = useCallback(() => {
    setStatusMessage(null);
    setErrorMessage(null);
  }, []);

  const signIn = useCallback(async () => {
    setIsSigningIn(true);
    setErrorMessage(null);
    try {
      const { user: authedUser } = await googleSignIn();
      setUser(authedUser);
      setNeedsAuth(false);
      setStatusMessage(`Connected to Google Sheets as ${authedUser.email || authedUser.displayName || 'School Account'}.`);
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Unable to complete Google sign-in right now.'
      );
    } finally {
      setIsSigningIn(false);
    }
  }, []);

  const signOut = useCallback(async () => {
    await logoutGoogleSheets();
    setUser(null);
    setNeedsAuth(true);
    setStatusMessage('Signed out from Google Sheets.');
  }, []);

  const syncSpecificRecords = useCallback(
    async (targetIds: string[], activeSpreadsheetId: string) => {
      const token = getAccessToken();
      if (!token) {
        setNeedsAuth(true);
        setErrorMessage('Please sign in with Google to publish records to Google Sheets.');
        return;
      }

      const targets = records.filter((item) => targetIds.includes(item.id));
      const admissionTargets = targets.filter((item) => item.kind === 'admission');
      const queryTargets = targets.filter((item) => item.kind === 'query');

      if (targets.length === 0) return;

      setIsSyncing(true);
      setErrorMessage(null);
      try {
        let updatedMeta = spreadsheet;
        if (admissionTargets.length > 0) {
          updatedMeta = await appendRowsToSchoolSheet({
            spreadsheetId: activeSpreadsheetId,
            tabName: ADMISSION_SHEET_TAB,
            rows: admissionTargets.map((item) => item.rowValues),
            accessToken: token,
          });
        }
        if (queryTargets.length > 0) {
          updatedMeta = await appendRowsToSchoolSheet({
            spreadsheetId: activeSpreadsheetId,
            tabName: QUERY_SHEET_TAB,
            rows: queryTargets.map((item) => item.rowValues),
            accessToken: token,
          });
        }

        if (updatedMeta) setSpreadsheet(updatedMeta);
        setRecords((prev) =>
          prev.map((item) =>
            targetIds.includes(item.id) ? { ...item, syncedToSheet: true } : item
          )
        );
        setStatusMessage(
          `Published ${targets.length} record${targets.length === 1 ? '' : 's'} to Google Spreadsheet "${updatedMeta?.title || 'Samar Study Hall'}".`
        );
      } catch (err) {
        setErrorMessage(
          err instanceof Error
            ? err.message
            : 'Failed to append records to the attached Google Spreadsheet.'
        );
      } finally {
        setIsSyncing(false);
      }
    },
    [records, spreadsheet]
  );

  const requestCreateSpreadsheet = useCallback(() => {
    const token = getAccessToken();
    if (!token || needsAuth) {
      setErrorMessage('Please sign in with Google first before creating the school spreadsheet.');
      return;
    }

    setConfirmation({
      title: 'Create New School Google Spreadsheet?',
      description:
        'A new Google Spreadsheet titled "Samar Study Hall — Admissions & Parent Queries" will be created in your Google account with pre-formatted "Admissions" and "Parent Queries" sheets.',
      details: [
        'Sheet 1: Admissions (11 columns including fee quote and notes)',
        'Sheet 2: Parent Queries (7 columns including contact phone and query message)',
      ],
      confirmLabel: 'Confirm & Create Spreadsheet',
      onConfirm: async () => {
        const activeToken = getAccessToken();
        if (!activeToken) throw new Error('Google sign-in expired. Please sign in again.');
        setIsSyncing(true);
        try {
          const meta = await createSchoolSpreadsheet(activeToken);
          setSpreadsheet(meta);
          setStatusMessage(`Created and attached "${meta.title}".`);
        } finally {
          setIsSyncing(false);
        }
      },
    });
  }, [needsAuth]);

  const requestAttachSpreadsheet = useCallback(
    (rawUrlOrId: string) => {
      const parsedId = parseSpreadsheetId(rawUrlOrId);
      if (!parsedId) {
        setErrorMessage('Please paste a valid Google Spreadsheet link or Spreadsheet ID.');
        return;
      }

      const token = getAccessToken();
      if (!token || needsAuth) {
        setErrorMessage('Please sign in with Google first to attach this spreadsheet.');
        return;
      }

      setConfirmation({
        title: 'Attach Existing Google Spreadsheet?',
        description:
          'This will link your school website to the selected Google Spreadsheet so admissions and parent queries can be appended to "Admissions" and "Parent Queries" tabs.',
        details: [`Spreadsheet ID: ${parsedId}`],
        confirmLabel: 'Confirm & Attach Spreadsheet',
        onConfirm: async () => {
          const activeToken = getAccessToken();
          if (!activeToken) throw new Error('Google sign-in expired. Please sign in again.');
          setIsSyncing(true);
          try {
            const meta = await fetchSpreadsheetMeta(parsedId, activeToken);
            setSpreadsheet(meta);
            setStatusMessage(`Attached Google Spreadsheet "${meta.title}".`);
          } finally {
            setIsSyncing(false);
          }
        },
      });
    },
    [needsAuth]
  );

  const queueSubmissionAndPromptPublish = useCallback(
    (entry: Omit<StoredSchoolSubmission, 'id' | 'syncedToSheet'>): StoredSchoolSubmission => {
      const newRecord: StoredSchoolSubmission = {
        ...entry,
        id: `${entry.kind}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        syncedToSheet: false,
      };
      setRecords((prev) => [newRecord, ...prev]);

      const token = getAccessToken();
      if (!needsAuth && token && spreadsheet) {
        const tabName = entry.kind === 'admission' ? ADMISSION_SHEET_TAB : QUERY_SHEET_TAB;
        setConfirmation({
          title: `Publish ${entry.kind === 'admission' ? 'Admission' : 'Parent Query'} to Google Sheet?`,
          description: `Append this submitted record to "${spreadsheet.title}" (${tabName} tab)?`,
          details: [
            `Reference ID: ${entry.referenceId}`,
            `Summary: ${entry.summary}`,
            `Target Tab: ${tabName}`,
          ],
          confirmLabel: 'Confirm & Publish Row',
          onConfirm: async () => {
            const activeToken = getAccessToken();
            if (!activeToken) throw new Error('Google sign-in expired. Please sign in again.');
            setIsSyncing(true);
            try {
              const updatedMeta = await appendRowsToSchoolSheet({
                spreadsheetId: spreadsheet.spreadsheetId,
                tabName,
                rows: [newRecord.rowValues],
                accessToken: activeToken,
              });
              setSpreadsheet(updatedMeta);
              setRecords((prev) =>
                prev.map((item) =>
                  item.id === newRecord.id ? { ...item, syncedToSheet: true } : item
                )
              );
              setStatusMessage(
                `Published ${newRecord.referenceId} to "${updatedMeta.title}" (${tabName}).`
              );
            } finally {
              setIsSyncing(false);
            }
          },
        });
      }

      return newRecord;
    },
    [needsAuth, spreadsheet]
  );

  const requestSyncAllPending = useCallback(
    (kindFilter?: 'admission' | 'query') => {
      if (!spreadsheet) {
        setErrorMessage('Please create or attach a Google Spreadsheet first.');
        return;
      }
      const token = getAccessToken();
      if (!token || needsAuth) {
        setErrorMessage('Please sign in with Google first before syncing records.');
        return;
      }

      const pending = records.filter(
        (item) => !item.syncedToSheet && (!kindFilter || item.kind === kindFilter)
      );
      if (pending.length === 0) {
        setStatusMessage('All saved records are already published to Google Sheets.');
        return;
      }

      const admissionCount = pending.filter((r) => r.kind === 'admission').length;
      const queryCount = pending.filter((r) => r.kind === 'query').length;

      setConfirmation({
        title: `Publish ${pending.length} Pending Record${pending.length === 1 ? '' : 's'} to Google Sheets?`,
        description: `This will append ${pending.length} saved submission${pending.length === 1 ? '' : 's'} to "${spreadsheet.title}". Existing rows will not be overwritten.`,
        details: [
          ...(admissionCount > 0 ? [`Admissions tab: +${admissionCount} row(s)`] : []),
          ...(queryCount > 0 ? [`Parent Queries tab: +${queryCount} row(s)`] : []),
        ],
        confirmLabel: 'Confirm & Publish All',
        onConfirm: async () => {
          await syncSpecificRecords(
            pending.map((item) => item.id),
            spreadsheet.spreadsheetId
          );
        },
      });
    },
    [needsAuth, records, spreadsheet, syncSpecificRecords]
  );

  const pendingAdmissionCount = records.filter(
    (item) => item.kind === 'admission' && !item.syncedToSheet
  ).length;
  const pendingQueryCount = records.filter(
    (item) => item.kind === 'query' && !item.syncedToSheet
  ).length;

  return (
    <GoogleSheetsContext.Provider
      value={{
        user,
        needsAuth,
        isSigningIn,
        isSyncing,
        spreadsheet,
        records,
        pendingAdmissionCount,
        pendingQueryCount,
        statusMessage,
        errorMessage,
        clearMessages,
        signIn,
        signOut,
        requestCreateSpreadsheet,
        requestAttachSpreadsheet,
        queueSubmissionAndPromptPublish,
        requestSyncAllPending,
      }}
    >
      {children}

      {/* Custom In-App Confirmation Dialog for Google Sheets Data Mutations */}
      {confirmation && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="sheet-confirm-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F172A]/85 backdrop-blur-sm"
        >
          <div className="relative w-full max-w-lg bg-[#F8FAFC] text-[#0F172A] border-t-4 border-t-[#8B1E2B] border border-slate-200 p-7 sm:p-8 shadow-[0_24px_64px_rgba(0,0,0,0.55)]">
            <button
              type="button"
              onClick={() => setConfirmation(null)}
              aria-label="Cancel spreadsheet action"
              className="absolute top-4 right-4 min-w-[40px] min-h-[40px] inline-flex items-center justify-center bg-[#0F172A] text-[#FBBF24] hover:bg-[#8B1E2B] hover:text-white transition-colors"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>

            <div className="flex items-center gap-2.5 text-[#8B1E2B]">
              <FileSpreadsheet className="w-5 h-5" aria-hidden="true" />
              <span className="text-xs font-bold tracking-[0.16em] uppercase">
                Google Sheets Confirmation
              </span>
            </div>

            <h3
              id="sheet-confirm-title"
              className="mt-2 font-display font-bold text-2xl text-[#0F172A] pr-8"
            >
              {confirmation.title}
            </h3>

            <p className="mt-3 text-sm sm:text-base leading-[1.6] text-slate-700">
              {confirmation.description}
            </p>

            {confirmation.details.length > 0 && (
              <ul className="mt-4 space-y-1.5 bg-white border border-slate-200 p-4 text-xs sm:text-sm text-[#0F172A]">
                {confirmation.details.map((line) => (
                  <li key={line} className="font-medium">
                    • {line}
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmation(null)}
                className="px-5 py-2.5 text-xs font-bold uppercase tracking-[0.1em] border border-slate-300 text-[#0F172A] hover:bg-slate-100 transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={async () => {
                  const action = confirmation.onConfirm;
                  setConfirmation(null);
                  try {
                    await action();
                  } catch (err) {
                    setErrorMessage(
                      err instanceof Error
                        ? err.message
                        : 'Google Sheets operation failed. Please check permissions.'
                    );
                  }
                }}
                className="inline-flex items-center gap-2 px-6 py-2.5 text-xs font-bold uppercase tracking-[0.1em] bg-[#8B1E2B] text-white hover:bg-[#0F172A] hover:text-[#FBBF24] transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{confirmation.confirmLabel}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </GoogleSheetsContext.Provider>
  );
}

export function useGoogleSheets(): GoogleSheetsContextValue {
  const ctx = useContext(GoogleSheetsContext);
  if (!ctx) {
    throw new Error('useGoogleSheets must be used within GoogleSheetsProvider');
  }
  return ctx;
}
