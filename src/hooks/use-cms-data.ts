
"use client";

import { useCallback, useEffect, useState } from "react";
import {
    CMS_EVENT,
    CmsRecord,
    getPublishedRecords,
    readCmsCollection,
    readHospitalSettings,
} from "@/lib/public-cms";

export function useCmsCollection<T = CmsRecord>(key: string) {
    const [records, setRecords] = useState<T[]>([]);

    const refresh = useCallback(() => {
        setRecords(readCmsCollection<T>(key));
    }, [key]);

    useEffect(() => {
        refresh();

        window.addEventListener(CMS_EVENT, refresh);
        window.addEventListener("storage", refresh);

        return () => {
            window.removeEventListener(CMS_EVENT, refresh);
            window.removeEventListener("storage", refresh);
        };
    }, [refresh]);

    return { records, refresh };
}

export function usePublishedCmsCollection<
    T extends CmsRecord = CmsRecord
>(
    key: string,
    section: "default" | "doctors" = "default"
) {
    const { records, refresh } = useCmsCollection<T>(key);

    return {
        records: getPublishedRecords(records, section) as T[],
        refresh,
    };
}

export function useHospitalSettings() {
    const [settings, setSettings] = useState<Record<string, unknown>>({});

    const refresh = useCallback(() => {
        setSettings(readHospitalSettings());
    }, []);

    useEffect(() => {
        refresh();

        window.addEventListener(CMS_EVENT, refresh);
        window.addEventListener("storage", refresh);

        return () => {
            window.removeEventListener(CMS_EVENT, refresh);
            window.removeEventListener("storage", refresh);
        };
    }, [refresh]);

    return settings;
}
