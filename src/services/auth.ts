import type { Session } from '@supabase/supabase-js';
import { authRedirectUrl, sendEmailSignInLink, signInWithGoogle } from '@msarinc/supabase';
import { AppUser } from '@/types/account';
import { supabase } from '@/services/supabase';

// On the web, sign-in comes back to the account page.
const redirectTo = () => authRedirectUrl('/hesap');

function toUser(session: Session | null): AppUser | null {
    if (!session) return null;
    const meta = session.user.user_metadata ?? {};
    const email = session.user.email ?? '';
    return { id: session.user.id, email, name: meta.full_name || meta.name || email.split('@')[0] };
}

/** Sign-in with Supabase: a link sent by e-mail, or Google (needs the Google provider, docs/02-supabase.md). */
export const authService = {
    async currentUser(): Promise<AppUser | null> {
        const { data } = await supabase.auth.getSession();
        return toUser(data.session);
    },

    /** Called with the signed-in user (or null) whenever the session changes. Returns an unsubscribe. */
    onChange(listener: (user: AppUser | null) => void): () => void {
        const { data } = supabase.auth.onAuthStateChange((_event, session) => listener(toUser(session)));
        return () => data.subscription.unsubscribe();
    },

    sendEmailLink: (email: string) => sendEmailSignInLink(email, redirectTo()),
    signInWithGoogle: () => signInWithGoogle(redirectTo()),

    async signOut() {
        await supabase.auth.signOut();
    },
};
