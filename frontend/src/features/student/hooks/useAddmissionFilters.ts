import { useState, useMemo } from "react";
import { DUMMY_ADMISSIONS } from "../data/addmission.data";
import type { AdmissionFilters } from "../types/addmission.types";

const INITIAL_FILTERS: AdmissionFilters = {
    search: "",
    status: "",
    admission_class: "",
    student_type: "",
};

export const useAdmissionFilters = () => {
    const [filters, setFilters] = useState<AdmissionFilters>(INITIAL_FILTERS);

    const updateFilter = <K extends keyof AdmissionFilters>(
        key: K,
        value: AdmissionFilters[K]
    ) => {
        setFilters((prev) => ({ ...prev, [key]: value }));
    };

    const resetFilters = () => setFilters(INITIAL_FILTERS);

    const filtered = useMemo(() => {
        return DUMMY_ADMISSIONS.filter((s) => {
            const q = filters.search.toLowerCase();
            const matchSearch =
                !q ||
                `${s.first_name} ${s.last_name}`.toLowerCase().includes(q) ||
                s.admission_no.toLowerCase().includes(q) ||
                s.phone.includes(q);

            const matchStatus = !filters.status || s.status === filters.status;
            const matchClass = !filters.admission_class || s.admission_class === filters.admission_class;
            const matchType = !filters.student_type || s.student_type === filters.student_type;

            return matchSearch && matchStatus && matchClass && matchType;
        });
    }, [filters]);

    const hasActiveFilters = Object.values(filters).some(Boolean);

    return { filters, filtered, hasActiveFilters, updateFilter, resetFilters };
};