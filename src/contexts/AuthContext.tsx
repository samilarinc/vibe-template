import React, { createContext, ReactNode, useContext, useEffect, useMemo, useState } from 'react';
import { listenForSignInLinks } from '@msarinc/supabase';
import { AppUser } from '@/types/account';
import { authService } from '@/services/auth';

interface AuthValue {
    /** The signed-in user, or null. */
    user: AppUser | null;
    /** True until the saved session has been read at startup. */
    loading: boolean;
}

const AuthContext = createContext<AuthValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<AppUser | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        authService
            .currentUser()
            .then(setUser)
            .finally(() => setLoading(false));
        return authService.onChange(setUser);
    }, []);

    // In the Android app, e-mail links come back through <scheme>://auth?code=….
    useEffect(listenForSignInLinks, []);

    const value = useMemo(() => ({ user, loading }), [user, loading]);
    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthValue {
    const value = useContext(AuthContext);
    if (!value) throw new Error('useAuth must be used inside AuthProvider');
    return value;
}
