/**
 * Dataset Selection Helper page component.
 *
 * Displays searchable pathology-to-dataset recommendations parsed from
 * `docs/assets/goto2.csv`.
 */

export const DatasetHelperPage = {
    name: 'DatasetHelperPage',
    props: {
        recommendations: { type: Array, default: () => [] }
    },
    data() {
        return {
            searchQuery: ''
        };
    },
    computed: {
        filteredRecommendations() {
            if (!this.recommendations.length) return [];
            if (!this.searchQuery) return this.recommendations;

            const query = this.searchQuery.toLowerCase();
            return this.recommendations.filter(rec =>
                rec.pathology.toLowerCase().includes(query) ||
                rec.dataset.toLowerCase().includes(query) ||
                rec.reason1.toLowerCase().includes(query) ||
                rec.reason2.toLowerCase().includes(query) ||
                rec.reason3.toLowerCase().includes(query) ||
                rec.caution.toLowerCase().includes(query)
            );
        }
    },
    template: `
        <div class="page-content">
            <div class="page-header">
                <h1><i class="fas fa-compass"></i> Dataset Selection Helper</h1>
                <p>Find the perfect dataset for your research needs based on pathology, accessibility, and quality criteria.</p>
            </div>

            <div class="dataset-helper-content">
                <div v-if="!recommendations || recommendations.length === 0" class="loading-state">
                    <i class="fas fa-spinner fa-spin"></i> Loading dataset recommendations...
                </div>

                <div v-else class="recommendations-table">
                    <div class="table-controls">
                        <input
                            type="text"
                            v-model="searchQuery"
                            placeholder="Search by pathology, dataset, or reason..."
                            class="search-input"
                        >
                    </div>

                    <div class="table-container">
                        <table class="helper-table">
                            <thead>
                                <tr>
                                    <th class="pathology-header">Pathology/Component</th>
                                    <th class="dataset-header">Dataset</th>
                                    <th class="benefits-header">Key Benefits</th>
                                    <th class="cautions-header">Cautions</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="rec in filteredRecommendations" :key="rec.dataset + '-' + rec.pathology">
                                    <td class="pathology-cell">
                                        <span class="pathology-tag">{{ rec.pathology }}</span>
                                    </td>
                                    <td class="dataset-cell">
                                        <a :href="rec.link"
                                           target="_blank"
                                           rel="noopener noreferrer"
                                           class="dataset-link-button">
                                            {{ rec.dataset }}
                                        </a>
                                    </td>
                                    <td class="reasons-cell">
                                        <ul class="reason-list">
                                            <li>{{ rec.reason1 }}</li>
                                            <li>{{ rec.reason2 }}</li>
                                            <li>{{ rec.reason3 }}</li>
                                        </ul>
                                    </td>
                                    <td class="caution-cell">
                                        <span class="caution-text">{{ rec.caution }}</span>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    `
};
