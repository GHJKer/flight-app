import { useState } from 'react'
import { apiClient } from '../services/apiClient'
import { v4 as uuidv4 } from 'uuid';
import type { LocationResponse } from '../types/locationsSearch.ts';

export function useCitySearch() {
    const [citiesResponse, setSitiesRespone] = useState<LocationResponse | null>(null);
    const [isCitiesLoading, setIsCitiesLoading] = useState(false);

        async function searchCities(keyword: string) {
        const params = {
            include: "AIRPORTS",
            keyword,
        }

        if (keyword.length < 3) return;
        try {
            setIsCitiesLoading(true);
            const apiResponse = await apiClient.get<LocationResponse>('/v1/reference-data/locations/cities', {
                params,
            });

            setSitiesRespone(apiResponse);
        } catch (error) {
            console.error('Error fetching cities:', error);
        } finally {
            setIsCitiesLoading(false);
        }
    }

    return {
        searchCities,
        citiesResponse,
        isCitiesLoading,
    }
}
