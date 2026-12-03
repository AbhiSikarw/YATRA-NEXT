import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  STORAGE_KEYS,
  readFromIndexedDb,
  readStoredValue,
  writeStoredValue,
} from '../utils/storage';

const DEFAULT_DRAFT = {
  destination: '',
  stayStyle: 'Boutique & Heritage Stays',
  startDate: '',
  travelers: '2 Travelers',
  notes: '',
};

const DEFAULT_CONTACT_PROFILE = {
  fullName: '',
  phone: '',
  email: '',
};

const TripPlanContext = createContext(null);

const isArray = (value) => Array.isArray(value);
const isPlainObject = (value) =>
  Boolean(value) && typeof value === 'object' && !Array.isArray(value);

export function TripPlanProvider({ children }) {
  const [savedItems, setSavedItems] = useState(() =>
    readStoredValue(STORAGE_KEYS.SAVED_TRIPS, [], isArray)
  );
  const [inquiries, setInquiries] = useState(() =>
    readStoredValue(STORAGE_KEYS.INQUIRIES, [], isArray)
  );
  const [customRoutes, setCustomRoutes] = useState(() =>
    readStoredValue(STORAGE_KEYS.CUSTOM_ROUTES, {}, isPlainObject)
  );
  const [storedFormState, setStoredFormState] = useState(() =>
    readStoredValue(
      STORAGE_KEYS.INQUIRY_FORM_DRAFT,
      { draft: DEFAULT_DRAFT, contact: DEFAULT_CONTACT_PROFILE },
      isPlainObject
    )
  );

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [drawerTab, setDrawerTab] = useState('plan');

  const inquiryDraft = {
    ...DEFAULT_DRAFT,
    ...(storedFormState?.draft || {}),
  };

  const contactProfile = {
    ...DEFAULT_CONTACT_PROFILE,
    ...(storedFormState?.contact || {}),
  };

  // Hydrate from IndexedDB if localStorage was cleared
  useEffect(() => {
    let active = true;

    async function hydrateBackup() {
      if (savedItems.length === 0) {
        const idbSaved = await readFromIndexedDb(STORAGE_KEYS.SAVED_TRIPS);
        if (active && Array.isArray(idbSaved) && idbSaved.length > 0) {
          setSavedItems(idbSaved);
        }
      }
      if (inquiries.length === 0) {
        const idbInquiries = await readFromIndexedDb(STORAGE_KEYS.INQUIRIES);
        if (active && Array.isArray(idbInquiries) && idbInquiries.length > 0) {
          setInquiries(idbInquiries);
        }
      }
      if (Object.keys(customRoutes).length === 0) {
        const idbRoutes = await readFromIndexedDb(STORAGE_KEYS.CUSTOM_ROUTES);
        if (active && isPlainObject(idbRoutes) && Object.keys(idbRoutes).length > 0) {
          setCustomRoutes(idbRoutes);
        }
      }
    }

    void hydrateBackup();
    return () => {
      active = false;
    };
    // Run once on initial mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    writeStoredValue(STORAGE_KEYS.SAVED_TRIPS, savedItems);
  }, [savedItems]);

  useEffect(() => {
    writeStoredValue(STORAGE_KEYS.INQUIRIES, inquiries);
  }, [inquiries]);

  useEffect(() => {
    writeStoredValue(STORAGE_KEYS.CUSTOM_ROUTES, customRoutes);
  }, [customRoutes]);

  useEffect(() => {
    writeStoredValue(STORAGE_KEYS.INQUIRY_FORM_DRAFT, storedFormState);
  }, [storedFormState]);

  const setInquiryDraft = useCallback((updater) => {
    setStoredFormState((prev) => {
      const currentDraft = { ...DEFAULT_DRAFT, ...(prev?.draft || {}) };
      const nextDraft =
        typeof updater === 'function' ? updater(currentDraft) : { ...currentDraft, ...updater };
      return {
        ...prev,
        draft: nextDraft,
      };
    });
  }, []);

  const setContactProfile = useCallback((updater) => {
    setStoredFormState((prev) => {
      const currentContact = { ...DEFAULT_CONTACT_PROFILE, ...(prev?.contact || {}) };
      const nextContact =
        typeof updater === 'function'
          ? updater(currentContact)
          : { ...currentContact, ...updater };
      return {
        ...prev,
        contact: nextContact,
      };
    });
  }, []);

  const saveRouteCustomization = useCallback((pkgId, config) => {
    if (!pkgId) return;
    setCustomRoutes((prev) => ({
      ...prev,
      [pkgId]: config,
    }));
  }, []);

  const isItemSaved = useCallback(
    (key) => savedItems.some((item) => item.key === key),
    [savedItems]
  );

  const toggleSaveItem = useCallback((item) => {
    setSavedItems((prev) => {
      const exists = prev.some((entry) => entry.key === item.key);
      if (exists) {
        return prev.filter((entry) => entry.key !== item.key);
      }
      return [item, ...prev];
    });
  }, []);

  const addOrUpdateSavedItem = useCallback((item) => {
    setSavedItems((prev) => {
      const filtered = prev.filter((entry) => entry.key !== item.key);
      return [item, ...filtered];
    });
  }, []);

  const removeSavedItem = useCallback((key) => {
    setSavedItems((prev) => prev.filter((entry) => entry.key !== key));
  }, []);

  const clearSavedItems = useCallback(() => {
    setSavedItems([]);
  }, []);

  const openDrawer = useCallback(
    (prefill = null, tab = 'plan') => {
      if (prefill) {
        setInquiryDraft((prev) => ({
          ...prev,
          ...prefill,
        }));
      }
      setDrawerTab(tab);
      setIsDrawerOpen(true);
    },
    [setInquiryDraft]
  );

  const closeDrawer = useCallback(() => {
    setIsDrawerOpen(false);
  }, []);

  const recordInquiry = useCallback((entry) => {
    const newRecord = {
      id: `YN-${String(Date.now()).slice(-6)}`,
      createdAt: new Date().toISOString(),
      ...entry,
    };
    setInquiries((prev) => [newRecord, ...prev]);
    return newRecord;
  }, []);

  const removeInquiry = useCallback((id) => {
    setInquiries((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const clearInquiryHistory = useCallback(() => {
    setInquiries([]);
  }, []);

  return (
    <TripPlanContext.Provider
      value={{
        savedItems,
        inquiries,
        customRoutes,
        isDrawerOpen,
        drawerTab,
        setDrawerTab,
        inquiryDraft,
        setInquiryDraft,
        contactProfile,
        setContactProfile,
        saveRouteCustomization,
        isItemSaved,
        toggleSaveItem,
        addOrUpdateSavedItem,
        removeSavedItem,
        clearSavedItems,
        openDrawer,
        closeDrawer,
        recordInquiry,
        removeInquiry,
        clearInquiryHistory,
      }}
    >
      {children}
    </TripPlanContext.Provider>
  );
}

export function useTripPlan() {
  const ctx = useContext(TripPlanContext);
  if (!ctx) {
    throw new Error('useTripPlan must be used inside TripPlanProvider');
  }
  return ctx;
}
