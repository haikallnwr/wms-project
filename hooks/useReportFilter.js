import { useDebounce } from "use-debounce"

export function useReportFilter(filters) {
    const [debounceFilter] = useDebounce(filters, 500)

    return debounceFilter
}