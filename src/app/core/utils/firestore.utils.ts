import {
  CollectionReference,
  DocumentReference,
  Firestore,
  QueryConstraint,
  Timestamp,
  addDoc,
  collection,
  collectionData,
  deleteDoc,
  doc,
  docData,
  query,
  updateDoc,
} from '@angular/fire/firestore';
import { Observable } from 'rxjs';

/**
 * Returns a typed collection reference.
 */
export function typedCollection<T>(
  firestore: Firestore,
  path: string,
): CollectionReference<T> {
  return collection(firestore, path) as CollectionReference<T>;
}

/**
 * Returns a typed document reference.
 */
export function typedDoc<T>(
  firestore: Firestore,
  path: string,
): DocumentReference<T> {
  return doc(firestore, path) as DocumentReference<T>;
}

/**
 * Streams all documents in a collection as an observable array.
 * Includes the Firestore document id on each item.
 */
export function streamCollection<T extends object>(
  firestore: Firestore,
  path: string,
  constraints: QueryConstraint[] = [],
): Observable<(T & { id: string })[]> {
  const ref = query(collection(firestore, path), ...constraints);
  return collectionData(ref, { idField: 'id' }) as Observable<(T & { id: string })[]>;
}

/**
 * Streams a single document as an observable.
 * Emits undefined when the document doesn't exist.
 */
export function streamDoc<T>(
  firestore: Firestore,
  path: string,
): Observable<T | undefined> {
  return docData(doc(firestore, path)) as Observable<T | undefined>;
}

/**
 * Adds a document to a collection and returns its new DocumentReference.
 */
export async function addDocument<T extends object>(
  firestore: Firestore,
  path: string,
  data: T,
): Promise<DocumentReference> {
  return addDoc(collection(firestore, path), data);
}

/**
 * Updates fields on a document by path. Merges shallowly — does not overwrite
 * fields that are not specified.
 */
export async function updateDocument(
  firestore: Firestore,
  path: string,
  data: Record<string, unknown>,
): Promise<void> {
  return updateDoc(doc(firestore, path), data);
}

/**
 * Deletes a document by path.
 */
export async function deleteDocument(firestore: Firestore, path: string): Promise<void> {
  return deleteDoc(doc(firestore, path));
}

/**
 * Converts a JS Date to a Firestore Timestamp.
 */
export function toTimestamp(date: Date): Timestamp {
  return Timestamp.fromDate(date);
}

/**
 * Strips undefined values from an object before writing to Firestore
 * (Firestore rejects `undefined` values).
 */
export function stripUndefined<T extends object>(obj: T): Partial<T> {
  return Object.fromEntries(
    Object.entries(obj).filter(([, v]) => v !== undefined),
  ) as Partial<T>;
}
