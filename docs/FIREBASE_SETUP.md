# Firebase setup — Trilha Jovem Ativa

Firebase project: `brincadeiras-a3d5a`

## Included in this branch
- Firebase Web SDK client initialization for the PWA.
- Environment-variable template in `.env.example`.
- Initial Firestore rules for user access and a restricted `privateActivities` collection.

The existing public catalogue is intentionally unchanged. The current 488 activities remain in the client-safe catalogue.

## Firebase Console tasks
1. In Authentication → Sign-in method, enable Email/Password and Google.
2. In Firestore Database, create the database in production mode.
3. Publish the repository's `firestore.rules` in Firestore → Rules.
4. Add the six `VITE_FIREBASE_*` values from the Firebase Web App configuration to the deployment environment.
5. Create an initial admin user through Firebase Authentication, then create `users/{uid}` in Firestore with `{ "role": "admin", "privateAccess": true }`. Do this only for the verified administrator account.

## Security notes
- Do not put Firebase Admin service-account keys in this repository or in browser environment variables.
- Do not allow clients to edit their own `role` or `privateAccess` fields.
- The rules intentionally deny all collections except the explicitly listed paths.
- These files establish the connection and security foundation; the sign-in screens, server-verified admin management, and private-category UI still need implementation and testing before production use.
