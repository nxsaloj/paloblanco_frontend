import { defineStore } from 'pinia';
import { ref, reactive } from 'vue';
import { getHistory } from '@/services/search.service';

interface HistoryItem {
    item_id: number;
    query: string;
}
interface HistoryResponse {
    items: HistoryItem[];
    status: 'loading' | 'success' | 'error';
}   

export const useSearchStore = defineStore('search', () => {
    let history: HistoryResponse = reactive<HistoryResponse>({
        items: [],
        status: 'success',
    });

    function fetchHistory(query: string) {
        history.items = [];
        history.status = "loading";
        if(!query) {
            history.status = 'success'
            return
        }
        getHistory(query).then((fetchedItems) => {
            history.items = fetchedItems;
            history.status = 'success';
            console.log('history items', fetchedItems)
        }).catch(() => {
            history.status = 'error';
        });
    }

    return { history, fetchHistory };
})