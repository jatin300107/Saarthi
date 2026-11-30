import { GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';
import { collection, doc, getDoc, getDocs, query, setDoc, where } from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from '../firebase';
import { ApiClient } from './apiClient';
import { AuditEvent, AuthUser, IngestedDocument, Scheme, SchemeVersion } from '../types';

const ADMIN_BOOTSTRAP_EMAIL = 'jatin30jan2007@gmail.com';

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

async function isCurrentFirebaseUserReviewer(): Promise<boolean> {
  const fbUser = auth.currentUser;
  if (!fbUser) return false;
  if (fbUser.email?.toLowerCase() === ADMIN_BOOTSTRAP_EMAIL) {
    return true;
  }

  const userPath = `users/${fbUser.uid}`;
  try {
    const snap = await getDoc(doc(db, 'users', fbUser.uid));
    if (!snap.exists()) return false;
    const role = snap.data()?.role;
    return role === 'admin' || role === 'reviewer';
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, userPath);
  }
}

export async function signInWithGoogle(): Promise<{ user: AuthUser; token: string; message: string }> {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });

  const credential = await signInWithPopup(auth, provider);
  const fbUser = credential.user;
  const email = (fbUser.email || '').trim().toLowerCase();
  const isDesignatedAdmin = email === ADMIN_BOOTSTRAP_EMAIL;
  const userPath = `users/${fbUser.uid}`;

  try {
    const userRef = doc(db, 'users', fbUser.uid);
    const existingSnap = await getDoc(userRef);

    if (!existingSnap.exists()) {
      await setDoc(
        userRef,
        stripUndefined({
          id: fbUser.uid,
          name: fbUser.displayName || email.split('@')[0] || 'SAARTHI User',
          email,
          role: isDesignatedAdmin ? 'admin' : 'citizen',
          designation: isDesignatedAdmin ? 'Portal Administrator' : 'Citizen Beneficiary',
          department: isDesignatedAdmin ? 'Department of Public Services' : 'General Public',
          createdAt: new Date().toISOString(),
        })
      );
    } else if (isDesignatedAdmin && existingSnap.data()?.role !== 'admin') {
      await setDoc(
        userRef,
        {
          role: 'admin',
          updatedAt: new Date().toISOString(),
        },
        { merge: true }
      );
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, userPath);
  }

  const idToken = await fbUser.getIdToken();
  return ApiClient.loginWithFirebase(idToken);
}

export async function signOutFirebase(): Promise<void> {
  if (auth.currentUser) {
    await signOut(auth);
  }
}

export async function fetchPublicApprovedSchemesFromFirestore(): Promise<Scheme[]> {
  const path = 'schemes';
  try {
    const approvedQuery = query(collection(db, 'schemes'), where('status', '==', 'approved'));
    const snap = await getDocs(approvedQuery);
    return snap.docs.map((d) => d.data() as Scheme);
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

export async function syncSchemeToFirestoreClient(
  scheme: Scheme,
  versions?: SchemeVersion[]
): Promise<void> {
  if (!auth.currentUser) return;
  const allowed = await isCurrentFirebaseUserReviewer();
  if (!allowed) return;

  const schemePath = `schemes/${scheme.id}`;
  try {
    await setDoc(doc(db, 'schemes', scheme.id), stripUndefined(scheme), { merge: true });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, schemePath);
  }

  if (versions && versions.length > 0) {
    for (const v of versions) {
      const versionDocId = `v_${v.version}`;
      const versionPath = `schemes/${scheme.id}/versions/${versionDocId}`;
      try {
        await setDoc(
          doc(db, 'schemes', scheme.id, 'versions', versionDocId),
          stripUndefined(v),
          { merge: true }
        );
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, versionPath);
      }
    }
  }
}

export async function syncDocumentToFirestoreClient(document: IngestedDocument): Promise<void> {
  if (!auth.currentUser) return;
  const allowed = await isCurrentFirebaseUserReviewer();
  if (!allowed) return;

  const docPath = `documents/${document.id}`;
  try {
    await setDoc(doc(db, 'documents', document.id), stripUndefined(document), { merge: true });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, docPath);
  }
}

export async function syncAuditToFirestoreClient(auditLog: AuditEvent): Promise<void> {
  if (!auth.currentUser) return;
  const allowed = await isCurrentFirebaseUserReviewer();
  if (!allowed) return;

  const auditPath = `audit_logs/${auditLog.id}`;
  try {
    const auditRef = doc(db, 'audit_logs', auditLog.id);
    const existing = await getDoc(auditRef);
    if (!existing.exists()) {
      await setDoc(auditRef, stripUndefined(auditLog));
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, auditPath);
  }
}
