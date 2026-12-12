import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  CheckCircle2,
  ExternalLink,
  FileSpreadsheet,
  Link2,
  LogOut,
  PlusCircle,
  RefreshCw,
} from 'lucide-react';
import { useGoogleSheets } from './GoogleSheetsContext';
import { GoogleSignInButton } from './GoogleSignInButton';

export function GoogleSheetsSyncBar({
  contextLabel = 'School Records',
}: {
  contextLabel?: string;
}) {
  const {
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
    requestSyncAllPending,
  } = useGoogleSheets();

  const [sheetUrlInput, setSheetUrlInput] = useState('');
  const totalPending = pendingAdmissionCount + pendingQueryCount;
  const syncedCount = records.filter((r) => r.syncedToSheet).length;

  return (
    <motion.div
      data-testid="google-sheets-sync-bar"
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.45 }}
      className="bg-[#0F172A] text-white border-t-4 border-t-[#8B1E2B] border border-slate-800 p-6 sm:p-8 shadow-[0_14px_40px_rgba(15,23,42,0.18)]"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div>
          <div className="flex items-center gap-2.5 text-[#FBBF24]">
            <FileSpreadsheet className="w-5 h-5" aria-hidden="true" />
            <span className="text-xs font-bold tracking-[0.16em] uppercase">
              Google Spreadsheet Sync · {contextLabel}
            </span>
          </div>
          <h3 className="mt-2 font-display font-bold text-2xl text-white">
            {spreadsheet ? spreadsheet.title : 'Connect Samar Study Hall Spreadsheet'}
          </h3>
          <p className="mt-1.5 text-sm text-slate-300 leading-[1.55]">
            {spreadsheet
              ? `Attached tabs: ${spreadsheet.sheetTabs.join(', ') || 'Admissions, Parent Queries'} · ${syncedCount} synced, ${totalPending} pending upload.`
              : `Sign in with Google to create or attach a Google Sheet where every Admission and Parent Query submission is recorded (${totalPending} waiting in queue).`}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          {needsAuth ? (
            <GoogleSignInButton
              onClick={signIn}
              disabled={isSigningIn}
              label={isSigningIn ? 'Connecting...' : 'Sign in with Google'}
            />
          ) : (
            <>
              <div className="px-3.5 py-2 bg-[#8B1E2B] border border-[#F59E0B]/40 text-xs text-white">
                Signed in: <span className="font-semibold">{user?.email || 'Connected'}</span>
              </div>

              {!spreadsheet && (
                <button
                  type="button"
                  onClick={requestCreateSpreadsheet}
                  disabled={isSyncing}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#F59E0B] text-[#0F172A] text-xs font-bold uppercase tracking-[0.1em] hover:bg-[#FBBF24] transition-colors disabled:opacity-60"
                >
                  <PlusCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Create School Sheet</span>
                </button>
              )}

              {spreadsheet && (
                <>
                  <button
                    type="button"
                    onClick={() => requestSyncAllPending()}
                    disabled={isSyncing || totalPending === 0}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#F59E0B] text-[#0F172A] text-xs font-bold uppercase tracking-[0.1em] hover:bg-[#FBBF24] transition-colors disabled:opacity-55"
                  >
                    <RefreshCw
                      className={`w-4 h-4 ${isSyncing ? 'animate-spin' : ''}`}
                      aria-hidden="true"
                    />
                    <span>
                      {totalPending > 0
                        ? `Publish ${totalPending} Pending`
                        : 'All Synced'}
                    </span>
                  </button>

                  <a
                    href={spreadsheet.spreadsheetUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-[#F59E0B]/55 text-[#FBBF24] text-xs font-bold uppercase tracking-[0.1em] hover:bg-[#F59E0B] hover:text-[#0F172A] transition-colors"
                  >
                    <span>Open Sheet</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </>
              )}

              <button
                type="button"
                onClick={signOut}
                title="Sign out from Google Sheets"
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 border border-slate-600 text-slate-200 text-xs font-semibold uppercase tracking-[0.08em] hover:text-[#FBBF24] hover:border-[#F59E0B]/60 transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Sign Out</span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* Attach Existing Spreadsheet Link/ID Form (visible when signed in) */}
      {!needsAuth && (
        <div className="mt-5 pt-5 border-t border-slate-700 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <label htmlFor="attach-sheet-url" className="sr-only">
            Existing Google Spreadsheet URL or ID
          </label>
          <input
            id="attach-sheet-url"
            type="text"
            value={sheetUrlInput}
            onChange={(e) => {
              setSheetUrlInput(e.target.value);
              clearMessages();
            }}
            placeholder="Paste an existing Google Spreadsheet link or ID to attach..."
            className="flex-1 bg-slate-800 border border-slate-600 px-4 py-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-[#F59E0B]"
          />
          <button
            type="button"
            onClick={() => {
              requestAttachSpreadsheet(sheetUrlInput);
            }}
            disabled={isSyncing || !sheetUrlInput.trim()}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 border border-[#F59E0B] text-[#FBBF24] text-xs font-bold uppercase tracking-[0.1em] hover:bg-[#F59E0B] hover:text-[#0F172A] transition-colors disabled:opacity-50 whitespace-nowrap"
          >
            <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Attach Sheet</span>
          </button>
        </div>
      )}

      {(statusMessage || errorMessage) && (
        <div className="mt-4">
          {statusMessage && (
            <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#FBBF24]">
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{statusMessage}</span>
            </p>
          )}
          {errorMessage && (
            <p role="alert" className="text-xs sm:text-sm font-medium text-rose-300">
              {errorMessage}
            </p>
          )}
        </div>
      )}
    </motion.div>
  );
}
