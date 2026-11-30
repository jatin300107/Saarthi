import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth, Auth } from 'firebase/auth';
import {
  getFirestore,
  doc,
  setDoc,
  getDocs,
  collection,
  deleteDoc,
  query,
  where,
  Firestore,
} from 'firebase/firestore';
import fs from 'fs';
import path from 'path';
import { AuditEvent, IngestedDocument, Scheme, SchemeVersion, UserRecord } from './types';

let dbInstance: Firestore | null = null;
let authInstance: Auth | null = null;

function stripUndefined<T>(value: T): T {
  if (Array.isArray(value)) {
    return value.map((item) => stripUndefined(item)) as unknown as T;
  }
  if (value !== null && typeof value === 'object') {
    const cleaned: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      if (v !== undefined) {
        cleaned[k] = stripUndefined(v);
      }
    }
    return cleaned as T;
  }
  return value;
}

export function getFirestoreDb(): Firestore | null {
  if (process.env.NODE_ENV === 'test') {
    return null;
  }

  if (dbInstance) return dbInstance;

  try {
    const configPath = path.resolve(process.cwd(), 'firebase-applet-config.json');
    if (!fs.existsSync(configPath)) {
      console.warn('Firestore: firebase-applet-config.json not found');
      return null;
    }

    const config = JSON.parse(fs.readFileSync(configPath, 'utf-8'));
    const app = getApps().some((a) => a.name === 'saarthi-server')
      ? getApp('saarthi-server')
      : initializeApp(config, 'saarthi-server');

    authInstance = getAuth(app);
    dbInstance = getFirestore(app, config.firestoreDatabaseId);
    console.log(`Firestore initialized with database ID: ${config.firestoreDatabaseId}`);
    return dbInstance;
  } catch (err) {
    console.error('Failed to initialize server Firestore:', err);
    return null;
  }
}

function hasAuthenticatedServerSession(): boolean {
  return Boolean(authInstance?.currentUser);
}

/**
 * Persists a scheme to Firestore when a Firebase Auth session is active
 */
export async function persistSchemeToFirestore(scheme: Scheme): Promise<void> {
  const db = getFirestoreDb();
  if (!db || !hasAuthenticatedServerSession()) return;
  try {
    await setDoc(doc(db, 'schemes', scheme.id), stripUndefined(scheme), { merge: true });
  } catch (err) {
    console.error(`Firestore error persisting scheme ${scheme.id}:`, err);
  }
}

/**
 * Deletes a scheme from Firestore when a Firebase Auth session is active
 */
export async function deleteSchemeFromFirestore(schemeId: string): Promise<void> {
  const db = getFirestoreDb();
  if (!db || !hasAuthenticatedServerSession()) return;
  try {
    await deleteDoc(doc(db, 'schemes', schemeId));
  } catch (err) {
    console.error(`Firestore error deleting scheme ${schemeId}:`, err);
  }
}

/**
 * Persists a user record to Firestore when a Firebase Auth session is active
 */
export async function persistUserToFirestore(user: UserRecord): Promise<void> {
  const db = getFirestoreDb();
  if (!db || !hasAuthenticatedServerSession()) return;
  try {
    await setDoc(doc(db, 'users', user.id), stripUndefined(user), { merge: true });
  } catch (err) {
    console.error(`Firestore error persisting user ${user.id}:`, err);
  }
}

/**
 * Persists an ingested document to Firestore when a Firebase Auth session is active
 */
export async function persistDocumentToFirestore(document: IngestedDocument): Promise<void> {
  const db = getFirestoreDb();
  if (!db || !hasAuthenticatedServerSession()) return;
  try {
    await setDoc(doc(db, 'documents', document.id), stripUndefined(document), { merge: true });
  } catch (err) {
    console.error(`Firestore error persisting document ${document.id}:`, err);
  }
}

/**
 * Persists an audit log event to Firestore when a Firebase Auth session is active
 */
export async function persistAuditLogToFirestore(auditLog: AuditEvent): Promise<void> {
  const db = getFirestoreDb();
  if (!db || !hasAuthenticatedServerSession()) return;
  try {
    await setDoc(doc(db, 'audit_logs', auditLog.id), stripUndefined(auditLog));
  } catch (err) {
    console.error(`Firestore error persisting audit log ${auditLog.id}:`, err);
  }
}

/**
 * Persists a scheme revision version to Firestore subcollection when a Firebase Auth session is active
 */
export async function persistVersionToFirestore(schemeId: string, version: SchemeVersion): Promise<void> {
  const db = getFirestoreDb();
  if (!db || !hasAuthenticatedServerSession()) return;
  try {
    const versionDocId = `v_${version.version}`;
    await setDoc(doc(db, 'schemes', schemeId, 'versions', versionDocId), stripUndefined(version), { merge: true });
  } catch (err) {
    console.error(`Firestore error persisting version for scheme ${schemeId}:`, err);
  }
}

/**
 * Loads publicly approved schemes from Firestore without violating security rules.
 * Privileged collections (users, documents, audit_logs, draft schemes) are only queried
 * when an authenticated Firebase Auth session is present.
 */
export async function fetchAllFromFirestore(): Promise<{
  schemes: Scheme[];
  users: UserRecord[];
  documents: IngestedDocument[];
  auditLogs: AuditEvent[];
} | null> {
  const db = getFirestoreDb();
  if (!db) return null;

  try {
    if (!hasAuthenticatedServerSession()) {
      const approvedSchemesQuery = query(
        collection(db, 'schemes'),
        where('status', '==', 'approved')
      );
      const schemesSnap = await getDocs(approvedSchemesQuery);
      const schemes = schemesSnap.docs.map((d) => d.data() as Scheme);
      return { schemes, users: [], documents: [], auditLogs: [] };
    }

    const [schemesSnap, usersSnap, docsSnap, auditSnap] = await Promise.all([
      getDocs(collection(db, 'schemes')),
      getDocs(collection(db, 'users')),
      getDocs(collection(db, 'documents')),
      getDocs(collection(db, 'audit_logs')),
    ]);

    const schemes = schemesSnap.docs.map((d) => d.data() as Scheme);
    const users = usersSnap.docs.map((d) => d.data() as UserRecord);
    const documents = docsSnap.docs.map((d) => d.data() as IngestedDocument);
    const auditLogs = auditSnap.docs.map((d) => d.data() as AuditEvent);

    return { schemes, users, documents, auditLogs };
  } catch (err) {
    console.error('Error fetching data from Firestore:', err);
    return null;
  }
}
