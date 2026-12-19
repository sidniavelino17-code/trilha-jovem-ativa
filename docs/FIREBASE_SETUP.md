# Firebase setup — Trilha Jovem Ativa

Firebase project: brincadeiras-a3d5a

## Included in this branch
- Firebase Web SDK client initialization for the PWA.
- Initial Firestore rules for user access and a restricted privateActivities collection.
- Assistente IA screen using Firebase AI Logic and the Gemini Developer API.

The existing public catalogue is intentionally unchanged. The current 488 activities remain in the client-safe catalogue.

## Enable the AI assistant

1. Open the [Firebase Console](https://console.firebase.google.com/project/brincadeiras-a3d5a/overview).
2. Go to **Serviços de IA → Lógica de IA** (AI Services → AI Logic).
3. Click **Começar** (Get started).
4. Choose **API Gemini Developer** when asked for the provider, then complete the guided setup.
5. Register the web app in **Segurança → App Check** with the reCAPTCHA Enterprise provider.
6. After registration, copy only the public reCAPTCHA Enterprise site key (not the secret key) and send it here so it can be added to src/lib/firebase.ts on the feature branch.
7. Keep the private reCAPTCHA secret only in the Firebase Console. Never put it in GitHub or browser code.
8. Return to the app and open **Assistente IA**.

The assistant uses the Firebase AI Logic client SDK. No Gemini API key or service-account secret is stored in this repository. The Firebase Console creates and manages the dedicated Gemini key for this integration. Usage is subject to the provider's quotas and pricing.

**No email/password login is required for the public Assistente IA screen.** The private-area login and Firestore access controls are a separate, optional feature.

## Private area (optional, separate feature)

To activate the private area later:
1. In Authentication → Sign-in method, enable the sign-in methods you intend to use.
2. In Firestore Database, create the database in production mode.
3. Publish the repository's firestore.rules in Firestore → Rules.
4. Create an account through the app's Área privada screen.
5. In Firebase Authentication, locate that account and copy its UID. In Firestore, create users/{UID} with { email: your verified email, role: admin, privateAccess: true }. Replace UID and email with the values of the account you control. Do not make anyone else an admin.

## Security notes
- Do not put Firebase Admin service-account keys, Gemini API keys, reCAPTCHA secret keys, or App Check debug tokens in this repository.
- Do not allow clients to edit their own role or privateAccess fields.
- The Firestore rules intentionally deny all collections except the explicitly listed paths.
- The Firebase SDK dependency is present in both package.json and bun.lock.
- Admins can add and remove private activities from the Área privada screen.
- The first administrator profile must be provisioned manually in Firestore; never grant admin role from the public client.