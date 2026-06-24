import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { useAuth } from './AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

type Language = 
  | 'en' | 'hi' | 'ta' | 'te' | 'bn' | 'mr' | 'gu' | 'kn' | 'ml' | 'pa' | 'or' | 'as' | 'ur' | 'ar' | 'fa';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (en: string, hi: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const { profile, user, refreshProfile } = useAuth();
  const [language, setLanguageState] = useState<Language>(() => {
    // Try to get from localStorage first for immediate results
    const saved = localStorage.getItem('language') as Language;
    const validLanguages: Language[] = ['en', 'hi', 'ta', 'te', 'bn', 'mr', 'gu', 'kn', 'ml', 'pa', 'or', 'as', 'ur', 'ar', 'fa'];
    return validLanguages.includes(saved) ? saved : 'en';
  });

  // Sync language with profile when it loads
  useEffect(() => {
    if (profile?.language) {
      const profileLang = profile.language as Language;
      setLanguageState(profileLang);
      localStorage.setItem('language', profileLang);
    }
  }, [profile?.language]);

  const setLanguage = async (lang: Language) => {
    // Update local state and localStorage first for responsiveness
    setLanguageState(lang);
    localStorage.setItem('language', lang);

    // If user is logged in, update Supabase
    if (user) {
      try {
        const { error } = await supabase
          .from('profiles')
          .update({ language: lang })
          .eq('user_id', user.id);

        if (error) {
          console.error('Error updating language:', error);
          toast.error('Failed to save language preference');
        } else {
          // Refresh profile to keep data in sync
          await refreshProfile();
        }
      } catch (err) {
        console.error('Failed to update language in Supabase:', err);
      }
    }
  };

  // ⚡ Bolt: Wrapped 't' translation function in useCallback to prevent referential identity changes
  // on every context render, which cascades down to prevent deep re-renders of components relying on context.
  const t = useCallback((en: string, hi: string) => {
    if (language === 'en') return en;
    if (language === 'hi') return hi;
    
    // For other Indian languages, default to Hindi as it's more likely to be understood
    const indianLangs: Language[] = ['ta', 'te', 'bn', 'mr', 'gu', 'kn', 'ml', 'pa', 'or', 'as', 'ur'];
    if (indianLangs.includes(language)) return hi;
    
    // Default to English for others (ar, fa)
    return en;
  }, [language]);

  const contextValue = useMemo(() => ({ language, setLanguage, t }), [language, t]);

  return (
    <LanguageContext.Provider value={contextValue}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
};

