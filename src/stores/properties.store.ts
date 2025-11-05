import { defineStore } from 'pinia';
import { reactive } from 'vue';
import { getProperties } from '@/services/properties.service';

interface PropertyItem {
    id: number;
    title: string;
    description: string;
    price: number;
    bathrooms: number;
    location: string;
    property_type: string;
    area_sqm: number;
}   

interface PropertiesResponse {
    items: PropertyItem[];
    status: 'loading' | 'success' | 'error';
}
export const usePropertiesStore = defineStore('properties', () => {
    const properties: PropertiesResponse = reactive<PropertiesResponse>({
        items: [],
        status: 'success',
    });

    function fetchProperties(query: String) {
        properties.items = [];
        properties.status = 'loading';
        if(!query) {
            properties.status = 'success'
            return
        }
        getProperties({query}).then((fetchedItems) => {
            properties.items = fetchedItems;
            properties.status = 'success';
            console.log('properties items', fetchedItems)
        }).catch(() => {
            properties.status = 'error';
        });
    }

    return { properties, fetchProperties };
})