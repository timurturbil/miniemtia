import { createApp, ref, computed, onMounted } from "https://unpkg.com/vue@3/dist/vue.esm-browser.prod.js";
import { fetchAllListings } from "./api.js";
import { formatMoney, stockLevel, totalsByCurrency, matchesQuery } from "./listing-utils.js";

createApp({
  setup() {
    const listings = ref([]);
    const query = ref("");
    const loading = ref(true);
    const error = ref(null);

    const filtered = computed(() =>
      query.value ? listings.value.filter((l) => matchesQuery(l, query.value)) : listings.value);

    onMounted(async () => {
      try {
        listings.value = await fetchAllListings();
      } catch (e) {
        error.value = e.message;
      } finally {
        loading.value = false;
      }
    });

    return {
      listings,
      query,
      loading,
      error,
      filtered,
      totalsByCurrency: computed(() => totalsByCurrency(listings.value)),
      formatMoney,
      stockLevel,
    };
  },
}).mount("#app");
