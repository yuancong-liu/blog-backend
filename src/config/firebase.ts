import { initializeApp, cert, type ServiceAccount } from 'firebase-admin/app';
import { getFirestore, type Firestore } from 'firebase-admin/firestore';
import { getStorage, type Storage } from 'firebase-admin/storage';
import { getAuth, type Auth } from 'firebase-admin/auth';

export const collections = {
  posts: 'posts',
  comments: 'comments',
  categories: 'categories',
  tags: 'tags',
  users: 'users',
  images: 'images',
} as const;

// Check if we're in development mode without Firebase config
const isLocalDevelopment =
  process.env.NODE_ENV === 'development' &&
  (!process.env.FIREBASE_PROJECT_ID || process.env.USE_MOCK_DATA === 'true');

// Export as real Firebase types to maintain type safety in the application
// The mock objects will be cast to these types
let db: Firestore;
let storage: Storage;
let auth: Auth;

if (isLocalDevelopment) {
  // eslint-disable-next-line no-console
  console.log('🔧 Running in local development mode with mock data');

  // Create mock objects for local development
  const mockDb = {
    collection: (_collectionName: string) => ({
      where: () => ({
        orderBy: () => ({
          limit: () => ({
            offset: () => ({
              get: async () => ({
                docs: [],
                empty: true,
              }),
            }),
          }),
          get: async () => ({
            docs: [],
            empty: true,
          }),
        }),
        limit: () => ({
          get: async () => ({
            docs: [],
            empty: true,
          }),
        }),
        get: async () => ({
          docs: [],
          empty: true,
        }),
        count: () => ({
          get: async () => ({
            data: () => ({ count: 0 }),
          }),
        }),
        where: () => ({
          limit: () => ({
            get: async () => ({
              docs: [],
              empty: true,
            }),
          }),
        }),
      }),
      orderBy: () => ({
        get: async () => ({
          docs: [],
          empty: true,
        }),
        limit: () => ({
          offset: () => ({
            get: async () => ({
              docs: [],
              empty: true,
            }),
          }),
        }),
      }),
      doc: (_id: string) => ({
        get: async () => ({
          exists: false,
          data: () => null,
          ref: {
            update: async () => {},
            delete: async () => {},
          },
        }),
        set: async () => {},
        update: async () => {},
        delete: async () => {},
      }),
      add: async () => ({
        id: `mock-${Date.now()}`,
      }),
      get: async () => ({
        docs: [],
        empty: true,
      }),
      limit: () => ({
        offset: () => ({
          get: async () => ({
            docs: [],
            empty: true,
          }),
        }),
      }),
      count: () => ({
        get: async () => ({
          data: () => ({ count: 0 }),
        }),
      }),
    }),
    settings: (_settings: { ignoreUndefinedProperties: boolean }) => {},
  };

  const mockStorage = {
    bucket: () => ({
      file: () => ({
        save: async () => {},
        makePublic: async () => {},
        publicUrl: () => 'https://mock-image-url.com/image.jpg',
        delete: async () => {},
      }),
      getFiles: async () => [[]],
    }),
  };

  const mockAuth = {
    verifyIdToken: async () => ({ uid: 'mock-user' }),
  };

  db = mockDb as unknown as Firestore;
  storage = mockStorage as unknown as Storage;
  auth = mockAuth as unknown as Auth;
} else {
  // eslint-disable-next-line no-console
  console.log('🔥 Initializing Firebase...');

  const serviceAccount: ServiceAccount = {
    projectId: process.env.FIREBASE_PROJECT_ID || '',
    privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL || '',
  };

  if (!serviceAccount.projectId || !serviceAccount.privateKey || !serviceAccount.clientEmail) {
    throw new Error('Missing Firebase configuration. Please check your environment variables.');
  }

  const app = initializeApp({
    credential: cert(serviceAccount),
    storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
  });

  const realDb = getFirestore(app);
  const realStorage = getStorage(app);
  const realAuth = getAuth(app);

  realDb.settings({
    ignoreUndefinedProperties: true,
  });

  db = realDb;
  storage = realStorage;
  auth = realAuth;
}

export { db, storage, auth };
export const isUsingMockData = isLocalDevelopment;
