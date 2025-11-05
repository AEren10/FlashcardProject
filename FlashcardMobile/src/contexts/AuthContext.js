/**
 * Authentication Context
 * Manages user authentication state and provides auth functions throughout the app
 */

import React, { createContext, useContext, useEffect, useState } from "react";
import supabase from "../supabase/client";
import { createDefaultLists, checkUserHasLists } from "../supabase/database";

// Create the context
const AuthContext = createContext({});

/**
 * AuthProvider component that wraps the app and provides authentication state
 */
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [initializing, setInitializing] = useState(true);
  const [isGuest, setIsGuest] = useState(false);

  useEffect(() => {
    // Get initial session
    const getInitialSession = async () => {
      try {
        const {
          data: { session },
        } = await supabase.auth.getSession();
        setSession(session);
        setUser(session?.user ?? null);
      } catch (error) {
        console.error("Error getting initial session:", error.message);
      } finally {
        setInitializing(false);
        setLoading(false);
      }
    };

    getInitialSession();

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      setSession(session);
      setUser(session?.user ?? null);
      setLoading(false);

      // Handle user sign up - create default lists
      if (event === "SIGNED_UP" && session?.user) {
        await handleNewUserSetup(session.user.id);
      }

      // Handle user sign in - check if they need default lists
      if (event === "SIGNED_IN" && session?.user) {
        await handleUserSignIn(session.user.id);
      }
    });

    return () => {
      subscription?.unsubscribe();
    };
  }, []);

  /**
   * Handle setup for new users (create default lists)
   */
  const handleNewUserSetup = async (userId) => {
    try {
      console.log("Setting up new user:", userId);
      const result = await createDefaultLists(userId);

      if (result.success) {
        console.log("Default lists created successfully");
      } else {
        console.error("Failed to create default lists:", result.error);
      }
    } catch (error) {
      console.error("Error in new user setup:", error.message);
    }
  };

  /**
   * Handle user sign in - check if they need default lists
   */
  const handleUserSignIn = async (userId) => {
    try {
      const { success, hasLists } = await checkUserHasLists();

      if (success && !hasLists) {
        console.log("User has no lists, creating default lists");
        await handleNewUserSetup(userId);
      }
    } catch (error) {
      console.error("Error checking user lists:", error.message);
    }
  };

  /**
   * Sign up a new user
   * Email confirmation disabled - user can login immediately
   */
  const signUp = async (email, password, metadata = {}) => {
    try {
      setLoading(true);
      setIsGuest(false);

      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: metadata,
          emailRedirectTo: undefined, // Disable email confirmation redirect
        },
      });

      if (error) throw error;

      // If user is created successfully, sign them in automatically
      // Note: Supabase may require email confirmation in production
      // For development, we'll try to sign in immediately
      if (data.user) {
        try {
          // Try to sign in immediately after sign up
          const { data: signInData, error: signInError } =
            await supabase.auth.signInWithPassword({
              email,
              password,
            });

          if (!signInError && signInData) {
            // Session will be updated automatically via onAuthStateChange
            return { success: true, data: signInData };
          }
        } catch (signInErr) {
          // If sign in fails (e.g., email confirmation required), user will need to confirm email
          console.warn("Auto sign-in after signup failed:", signInErr.message);
          // Return success anyway - user can sign in after confirming email
        }
      }

      return { success: true, data };
    } catch (error) {
      console.error("Sign up error:", error.message);
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  /**
   * Sign in user
   */
  const signIn = async (email, password) => {
    try {
      setLoading(true);
      setIsGuest(false);

      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;

      return { success: true, data };
    } catch (error) {
      console.error("Sign in error:", error.message);
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  /**
   * Sign in as guest (no authentication required)
   */
  const signInAsGuest = () => {
    setIsGuest(true);
    setUser({ id: "guest", email: null, isGuest: true });
    setSession({ user: { id: "guest", email: null, isGuest: true } });
    setLoading(false);
    return { success: true };
  };

  /**
   * Sign out user
   */
  const signOut = async () => {
    try {
      setLoading(true);

      // If guest, just clear guest state
      if (isGuest) {
        setIsGuest(false);
        setUser(null);
        setSession(null);
        setLoading(false);
        return { success: true };
      }

      const { error } = await supabase.auth.signOut();

      if (error) throw error;

      setIsGuest(false);
      return { success: true };
    } catch (error) {
      console.error("Sign out error:", error.message);
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  /**
   * Reset password
   */
  const resetPassword = async (email) => {
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email);

      if (error) throw error;

      return { success: true };
    } catch (error) {
      console.error("Reset password error:", error.message);
      return { success: false, error: error.message };
    }
  };

  /**
   * Update user profile
   */
  const updateProfile = async (updates) => {
    try {
      setLoading(true);

      const { error } = await supabase.auth.updateUser({
        data: updates,
      });

      if (error) throw error;

      return { success: true };
    } catch (error) {
      console.error("Update profile error:", error.message);
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  /**
   * Check if user is authenticated (including guest users)
   */
  const isAuthenticated = () => {
    return (!!user && !!session) || isGuest;
  };

  /**
   * Check if user is a guest
   */
  const isGuestUser = () => {
    return isGuest;
  };

  /**
   * Get user ID
   */
  const getUserId = () => {
    return user?.id || null;
  };

  /**
   * Get user email
   */
  const getUserEmail = () => {
    return user?.email || null;
  };

  // Context value
  const value = {
    // State
    user,
    session,
    loading,
    initializing,
    isGuest,

    // Methods
    signUp,
    signIn,
    signInAsGuest,
    signOut,
    resetPassword,
    updateProfile,

    // Helpers
    isAuthenticated,
    isGuestUser,
    getUserId,
    getUserEmail,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

/**
 * Hook to use the auth context
 */
export const useAuth = () => {
  const context = useContext(AuthContext);

  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
};

export default AuthContext;
