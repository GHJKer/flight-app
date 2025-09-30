import type { LocationData, mappedCities, Relationship } from '../types/locationsSearch.ts';
import { v4 as uuidv4 } from 'uuid';

export function mapCitiesToSelect(cities: LocationData[]): mappedCities[] {
    const mapCities = cities.map((item: LocationData) => {
        const categoryId = uuidv4();
        if (item.relationships) {
            const relationships = item.relationships.map((rel: Relationship): mappedCities => {
                return {
                    id: rel.id,
                    categoryId,
                    name: item.name,
                    countryCode: item.address.countryCode,
                }
            });
            return relationships ? relationships : null
        } else return null
    });

    console.log(mapCities.filter(item => item !== null).flat());


    return mapCities.filter(item => item !== null).flat();
}
