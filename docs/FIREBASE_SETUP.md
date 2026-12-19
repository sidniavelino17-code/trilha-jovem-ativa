# Firebase setup — Trilha Jovem Ativa

Firebase project: `brincadeiras-a3d5a`

## Included in this branch
- Firebase Web SDK client initialization for the PWA.
- Environment-variable template in `.env.example`.
- Initial Firestore rules for user access and a restricted `privateActivities` collection.

The existing public catalogue is intentionally unchanged. The current 488 activities remain in the client-safe catalogue.

## Firebase Console tasks
The supplied Firebase Web App configuration is already in `src/lib/firebase.ts`. It is public client configuration, not a service-account secret. The app now includes email/password registration and sign-in, Google sign-in, an access-controlled private collection, and an admin screen to grant/revoke access by registered email.

1. In Authentication → Sign-in method, enable Email/Password and Google.
2. In Firestore Database, create the database in production mode.
3. Publish the repository's `firestore.rules` in Firestore → Rules.
4. Create your own account through the app's Área privada screen.
5. In Firebase Authentication, locate that account and copy its UID. In Firestore, create `users/{UID}` with `{ "email": "your verified email", "role": "admin", "privateAccess": true }`. Replace UID and email with the values of the account you control. Do not make anyone else an admin.

## Security notes
- Do not put Firebase Admin service-account keys in this repository or in browser environment variables.
- Do not allow clients to edit their own `role` or `privateAccess` fields.
- The rules intentionally deny all collections except the explicitly listed paths.
- These files establish the connection and security foundation; the sign-in screens, server-verified admin management, and private-category UI still need implementation and testing before production use.
