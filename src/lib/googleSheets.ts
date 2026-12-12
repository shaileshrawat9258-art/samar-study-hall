import { getApp, getApps, initializeApp } from 'firebase/app';
import {
  GoogleAuthProvider,
  getAuth,
  onAuthStateChanged,
  signInWithPopup,
  type User,
} from 'firebase/auth';
import firebaseConfig from '../../firebase-applet-config.json';
import {
  ADMISSION_SHEET_HEADERS,
  ADMISSION_SHEET_TAB,
  QUERY_SHEET_HEADERS,
  QUERY_SHEET_TAB,
} from './school';

export const SCOPES = ['https://www.googleapis.com/auth/spreadsheets'] as const;

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);

const provider = new GoogleAuthProvider();
for (const scope of SCOPES) {
  provider.addScope(scope);
}

// Track sign-in lifecycle and keep OAuth access token strictly in memory (never in web storage)
let isSigningIn = false;
let cachedAccessToken: string | null = null;

export interface ConnectedSpreadsheetMeta {
  spreadsheetId: string;
  title: string;
  spreadsheetUrl: string;
  sheetTabs: string[];
}

export function initAuth(
  onAuthSuccess?: (user: User, token: string) => void,
  onAuthFailure?: () => void
) {
  return onAuthStateChanged(auth, async (user: User | null) => {
    if (user) {
      if (cachedAccessToken) {
        onAuthSuccess?.(user, cachedAccessToken);
      } else if (!isSigningIn) {
        cachedAccessToken = null;
        onAuthFailure?.();
      }
    } else {
      cachedAccessToken = null;
      onAuthFailure?.();
    }
  });
}

export async function googleSignIn(): Promise<{ user: User; accessToken: string }> {
  try {
    isSigningIn = true;
    const result = await signInWithPopup(auth, provider);
    const credential = GoogleAuthProvider.credentialFromResult(result);
    if (!credential?.accessToken) {
      throw new Error('Google sign-in completed, but no Google Sheets access token was issued.');
    }
    cachedAccessToken = credential.accessToken;
    return { user: result.user, accessToken: cachedAccessToken };
  } finally {
    isSigningIn = false;
  }
}

export function getAccessToken(): string | null {
  return cachedAccessToken;
}

export async function logoutGoogleSheets(): Promise<void> {
  await auth.signOut();
  cachedAccessToken = null;
}

async function sheetsFetch<T>(url: string, accessToken: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    ...init,
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
  });

  if (!response.ok) {
    let detail = `Google Sheets request failed (${response.status})`;
    try {
      const payload = (await response.json()) as { error?: { message?: string } };
      if (payload?.error?.message) {
        detail = payload.error.message;
      }
    } catch {
      // ignore non-JSON error body
    }
    throw new Error(detail);
  }

  return (await response.json()) as T;
}

export async function fetchSpreadsheetMeta(
  spreadsheetId: string,
  accessToken: string
): Promise<ConnectedSpreadsheetMeta> {
  const data = await sheetsFetch<{
    spreadsheetId: string;
    spreadsheetUrl: string;
    properties?: { title?: string };
    sheets?: Array<{ properties?: { title?: string } }>;
  }>(
    `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(spreadsheetId)}?fields=spreadsheetId,spreadsheetUrl,properties.title,sheets.properties.title`,
    accessToken
  );

  return {
    spreadsheetId: data.spreadsheetId,
    title: data.properties?.title || 'Samar Study Hall Records',
    spreadsheetUrl:
      data.spreadsheetUrl ||
      `https://docs.google.com/spreadsheets/d/${data.spreadsheetId}/edit`,
    sheetTabs: (data.sheets ?? [])
      .map((sheet) => sheet.properties?.title)
      .filter((name): name is string => Boolean(name)),
  };
}

export async function createSchoolSpreadsheet(
  accessToken: string
): Promise<ConnectedSpreadsheetMeta> {
  const created = await sheetsFetch<{
    spreadsheetId: string;
    spreadsheetUrl: string;
    properties?: { title?: string };
    sheets?: Array<{ properties?: { title?: string } }>;
  }>('https://sheets.googleapis.com/v4/spreadsheets', accessToken, {
    method: 'POST',
    body: JSON.stringify({
      properties: {
        title: 'Samar Study Hall — Admissions & Parent Queries',
      },
      sheets: [
        { properties: { title: ADMISSION_SHEET_TAB } },
        { properties: { title: QUERY_SHEET_TAB } },
      ],
    }),
  });

  const spreadsheetId = created.spreadsheetId;

  // Populate clean column headers on both newly created sheets
  await sheetsFetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(spreadsheetId)}/values:batchUpdate`,
    accessToken,
    {
      method: 'POST',
      body: JSON.stringify({
        valueInputOption: 'USER_ENTERED',
        data: [
          {
            range: `'${ADMISSION_SHEET_TAB}'!A1`,
            values: [[...ADMISSION_SHEET_HEADERS]],
          },
          {
            range: `'${QUERY_SHEET_TAB}'!A1`,
            values: [[...QUERY_SHEET_HEADERS]],
          },
        ],
      }),
    }
  );

  return {
    spreadsheetId,
    title: created.properties?.title || 'Samar Study Hall — Admissions & Parent Queries',
    spreadsheetUrl:
      created.spreadsheetUrl ||
      `https://docs.google.com/spreadsheets/d/${spreadsheetId}/edit`,
    sheetTabs: [ADMISSION_SHEET_TAB, QUERY_SHEET_TAB],
  };
}

async function ensureSheetTabWithHeaders(
  spreadsheetId: string,
  tabName: string,
  headers: readonly string[],
  existingTabs: string[],
  accessToken: string
): Promise<void> {
  if (!existingTabs.includes(tabName)) {
    await sheetsFetch(
      `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(spreadsheetId)}:batchUpdate`,
      accessToken,
      {
        method: 'POST',
        body: JSON.stringify({
          requests: [{ addSheet: { properties: { title: tabName } } }],
        }),
      }
    );

    await sheetsFetch(
      `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(spreadsheetId)}/values/${encodeURIComponent(`'${tabName}'!A1`)}?valueInputOption=USER_ENTERED`,
      accessToken,
      {
        method: 'PUT',
        body: JSON.stringify({
          values: [[...headers]],
        }),
      }
    );
    return;
  }

  // Check if row 1 already contains headers; add them only if the tab is empty
  const firstRow = await sheetsFetch<{ values?: string[][] }>(
    `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(spreadsheetId)}/values/${encodeURIComponent(`'${tabName}'!A1:K1`)}`,
    accessToken
  );

  if (!firstRow.values || firstRow.values.length === 0) {
    await sheetsFetch(
      `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(spreadsheetId)}/values/${encodeURIComponent(`'${tabName}'!A1`)}?valueInputOption=USER_ENTERED`,
      accessToken,
      {
        method: 'PUT',
        body: JSON.stringify({
          values: [[...headers]],
        }),
      }
    );
  }
}

export async function appendRowsToSchoolSheet(params: {
  spreadsheetId: string;
  tabName: typeof ADMISSION_SHEET_TAB | typeof QUERY_SHEET_TAB;
  rows: string[][];
  accessToken: string;
}): Promise<ConnectedSpreadsheetMeta> {
  const meta = await fetchSpreadsheetMeta(params.spreadsheetId, params.accessToken);
  const headers =
    params.tabName === ADMISSION_SHEET_TAB ? ADMISSION_SHEET_HEADERS : QUERY_SHEET_HEADERS;

  await ensureSheetTabWithHeaders(
    params.spreadsheetId,
    params.tabName,
    headers,
    meta.sheetTabs,
    params.accessToken
  );

  await sheetsFetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(params.spreadsheetId)}/values/${encodeURIComponent(`'${params.tabName}'!A1`)}:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`,
    params.accessToken,
    {
      method: 'POST',
      body: JSON.stringify({
        values: params.rows,
      }),
    }
  );

  return fetchSpreadsheetMeta(params.spreadsheetId, params.accessToken);
}
