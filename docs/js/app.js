/**
 * NeuroDataHub Vue.js 2 root application (native ES module, zero build step).
 *
 * Orchestrates catalog loading, reactive dataset filtering, responsive viewport
 * tracking, sidebar navigation, the age range slider, and Chart.js plots inside
 * the dataset detail modal.
 */

import { APP_CONFIG } from './config.js';
import {
    Utils,
    fetchNoCache,
    parseDatasetTSV,
    parseDemographicsCSV,
    parseRecommendationsCSV
} from './parsers.js';
import { createAgeChart, createGenderChart } from './charts.js';
import { DatasetModal } from './components/DatasetModal.js';
import { DatasetHelperPage } from './components/DatasetHelperPage.js';
import { SubmitDatasetPage } from './components/SubmitDatasetPage.js';
import { CliPage } from './components/CliPage.js';
import { VersionHistoryPage } from './components/VersionHistoryPage.js';

// In-memory promise for the current page visit only (fetched with cache: 'no-store')
let demographicsPromise = null;

new window.Vue({
    el: '#app',

    components: {
        DatasetModal,
        DatasetHelperPage,
        SubmitDatasetPage,
        CliPage,
        VersionHistoryPage
    },

    data() {
        return {
            // Dataset catalog state
            datasets: [],
            isLoading: true,
            errorLoading: null,

            // Dataset modal state
            showModal: false,
            selectedDataset: null,

            // Filtering controls
            searchQuery: '',
            selectedPathology: '',
            ageRange: [...APP_CONFIG.AGE_RANGE.DEFAULT],
            minPossibleAge: APP_CONFIG.AGE_RANGE.MIN,
            maxPossibleAge: APP_CONFIG.AGE_RANGE.MAX,

            // Layout and responsive viewport state
            isGridView: true,
            windowWidth: window.innerWidth,

            // Navigation state
            sidebarOpen: false,
            sidebarClosing: false,
            currentPage: 'home',

            // Dataset Helper recommendations
            datasetRecommendations: [],

            // Active Chart.js instances (destroyed when modal closes)
            ageChartInstance: null,
            genderChartInstance: null
        };
    },

    computed: {
        /** Filter catalog entries by search term, pathology, and age range. */
        filteredDatasets() {
            if (!this.datasets.length) return [];

            const query = this.searchQuery.toLowerCase();
            const pathology = this.selectedPathology.toLowerCase();

            return this.datasets.filter(dataset => {
                const matchesSearch = !query || dataset.name.toLowerCase().includes(query);
                const matchesPathology = !pathology || dataset.pathology.toLowerCase() === pathology;

                const minAge = Number.parseFloat(dataset.minAge) || APP_CONFIG.AGE_RANGE.MIN;
                const maxAge = Number.parseFloat(dataset.maxAge) || APP_CONFIG.AGE_RANGE.MAX;
                const matchesAge = minAge <= this.ageRange[1] && maxAge >= this.ageRange[0];

                return matchesSearch && matchesPathology && matchesAge;
            });
        },

        /** True if the selected dataset reports any non-zero CDR breakdown counts. */
        hasCDRDistribution() {
            if (!this.selectedDataset) return false;

            const cdrValues = [
                this.selectedDataset.cdr0_0,
                this.selectedDataset.cdr0_5,
                this.selectedDataset.cdr1_0,
                this.selectedDataset.cdr2_0,
                this.selectedDataset.cdr3_0
            ];

            return cdrValues.some(value => Number(value || 0) > 0);
        },

        /** Valid curated research articles associated with the selected dataset. */
        publicationCards() {
            if (!this.selectedDataset) return [];

            const articles = [
                {
                    link: this.selectedDataset.researchArticle1Link,
                    title: this.selectedDataset.researchArticle1Title,
                    description: this.selectedDataset.researchArticle1Description
                },
                {
                    link: this.selectedDataset.researchArticle2Link,
                    title: this.selectedDataset.researchArticle2Title,
                    description: this.selectedDataset.researchArticle2Description
                }
            ];

            return articles.filter(article =>
                Utils.isValidLink(article.link) && Utils.isValidLink(article.title)
            );
        }
    },

    methods: {
        /** Load primary catalog TSV with browser caching disabled. */
        async loadDatasets() {
            try {
                this.isLoading = true;
                this.errorLoading = null;

                const tsvText = await fetchNoCache(APP_CONFIG.DATA_FILE_PATH);
                this.datasets = parseDatasetTSV(tsvText);
            } catch (error) {
                console.error('Error loading datasets:', error);
                this.errorLoading = `Failed to load datasets: ${error.message}`;
            } finally {
                this.isLoading = false;
            }
        },

        /** Load pathology-to-dataset recommendations CSV with caching disabled. */
        async loadDatasetRecommendations() {
            try {
                const csvText = await fetchNoCache(APP_CONFIG.RECOMMENDATIONS_PATH);
                this.datasetRecommendations = parseRecommendationsCSV(csvText);
            } catch (error) {
                console.error('Error loading dataset recommendations:', error);
            }
        },

        /** Fetch pre-aggregated age/sex counts once per page visit (never HTTP-cached). */
        loadDemographics() {
            if (!demographicsPromise) {
                demographicsPromise = fetchNoCache(APP_CONFIG.SUMMARY_PATH)
                    .then(parseDemographicsCSV)
                    .catch(error => {
                        demographicsPromise = null;
                        throw error;
                    });
            }
            return demographicsPromise;
        },

        /** Open dataset detail modal and mount Chart.js visualizations. */
        async viewDetails(dataset) {
            this.selectedDataset = dataset;
            this.showModal = true;

            await this.$nextTick();
            await Promise.all([
                this.plotAgeChart(dataset.name),
                this.plotGenderChart(dataset.name)
            ]);
        },

        /** Close dataset detail modal and release Chart.js resources. */
        closeModal() {
            this.showModal = false;
            this.selectedDataset = null;
            this.destroyCharts();
        },

        /** Destroy active Chart.js instances to avoid canvas/memory leaks. */
        destroyCharts() {
            if (this.ageChartInstance) {
                this.ageChartInstance.destroy();
                this.ageChartInstance = null;
            }
            if (this.genderChartInstance) {
                this.genderChartInstance.destroy();
                this.genderChartInstance = null;
            }
        },

        async plotAgeChart(datasetName) {
            try {
                if (this.ageChartInstance) {
                    this.ageChartInstance.destroy();
                    this.ageChartInstance = null;
                }

                const summary = (await this.loadDemographics())[datasetName];
                if (!summary?.age) return;

                this.ageChartInstance = createAgeChart(
                    document.getElementById('ageChart'),
                    summary.age
                );
            } catch (error) {
                console.warn(`Error plotting age chart for ${datasetName}:`, error);
            }
        },

        async plotGenderChart(datasetName) {
            try {
                if (this.genderChartInstance) {
                    this.genderChartInstance.destroy();
                    this.genderChartInstance = null;
                }

                const summary = (await this.loadDemographics())[datasetName];
                if (!summary?.sex) return;

                this.genderChartInstance = createGenderChart(
                    document.getElementById('genderChart'),
                    summary.sex
                );
            } catch (error) {
                console.warn(`Error plotting gender chart for ${datasetName}:`, error);
            }
        },

        toggleHover(dataset, isHovered) {
            if (dataset) {
                dataset.hovered = isHovered;
            }
        },

        toggleView() {
            this.isGridView = !this.isGridView;
        },

        resetFilters() {
            this.searchQuery = '';
            this.selectedPathology = '';
            this.ageRange = [...APP_CONFIG.AGE_RANGE.DEFAULT];

            if (this.$refs.ageSlider?.noUiSlider) {
                this.$refs.ageSlider.noUiSlider.set(this.ageRange);
            }
        },

        handleResize() {
            this.windowWidth = window.innerWidth;
        },

        handleKeydown(event) {
            if (event.key === 'Escape') {
                if (this.showModal) {
                    this.closeModal();
                } else if (this.sidebarOpen) {
                    this.closeSidebar();
                }
            }
        },

        initializeAgeSlider() {
            if (!this.$refs.ageSlider || typeof window.noUiSlider === 'undefined') {
                console.warn('Age slider initialization skipped: element or noUiSlider unavailable');
                return;
            }

            try {
                window.noUiSlider.create(this.$refs.ageSlider, {
                    start: this.ageRange,
                    connect: true,
                    step: 1,
                    range: {
                        min: this.minPossibleAge,
                        max: this.maxPossibleAge
                    },
                    tooltips: true,
                    orientation: 'horizontal',
                    format: {
                        to: value => Math.round(value),
                        from: value => Number(value)
                    }
                });

                this.$refs.ageSlider.classList.add('modern-slider');
                this.$refs.ageSlider.noUiSlider.on('update', values => {
                    this.ageRange = values.map(v => Number.parseInt(v, 10));
                });
            } catch (error) {
                console.error('Error initializing age slider:', error);
            }
        },

        toggleSidebar() {
            this.sidebarOpen = !this.sidebarOpen;
        },

        closeSidebar() {
            this.sidebarClosing = true;
            window.setTimeout(() => {
                this.sidebarOpen = false;
                this.sidebarClosing = false;
            }, 150);
        },

        setCurrentPage(page) {
            if (page === this.currentPage) {
                this.closeSidebar();
                return;
            }

            this.sidebarClosing = true;
            window.setTimeout(() => {
                this.currentPage = page;
                this.sidebarOpen = false;
                this.sidebarClosing = false;
            }, 200);
        }
    },

    mounted() {
        this.loadDatasets();
        this.loadDatasetRecommendations();

        this.handleResize();
        window.addEventListener('resize', this.handleResize);
        document.addEventListener('keydown', this.handleKeydown);

        this.$nextTick(() => {
            this.initializeAgeSlider();
        });
    },

    beforeDestroy() {
        window.removeEventListener('resize', this.handleResize);
        document.removeEventListener('keydown', this.handleKeydown);
        this.destroyCharts();
    }
});
