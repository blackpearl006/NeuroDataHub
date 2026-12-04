/**
 * Dataset Details Modal component.
 *
 * Displays structured metadata, modality icons, pre-aggregated Chart.js age/sex
 * plots (mounted by the parent app on canvas IDs `ageChart` and `genderChart`),
 * and curated research articles for the currently selected dataset.
 */

import { APP_CONFIG, MODALITIES } from '../config.js';

export const DatasetModal = {
    name: 'DatasetModal',
    props: {
        visible: { type: Boolean, required: true },
        dataset: { type: Object, default: null },
        hasCdrDistribution: { type: Boolean, default: false },
        publicationCards: { type: Array, default: () => [] }
    },
    data() {
        return {
            hoveredModality: null,
            hoveredPubIdx: null,
            modalities: MODALITIES,
            defaultImage: APP_CONFIG.DEFAULT_IMAGE
        };
    },
    computed: {
        activeModalities() {
            if (!this.dataset) return [];
            return this.modalities.filter(mod => this.dataset[mod.key] === 1);
        }
    },
    methods: {
        onImageError(event) {
            event.target.src = this.defaultImage;
        }
    },
    template: `
        <div v-if="visible && dataset" class="modal-overlay" @click.self="$emit('close')">
            <div class="modal">
                <!-- Modal Header: Title and Thumbnail -->
                <div class="modal-header" style="display: flex; align-items: flex-start; justify-content: space-between; position: relative;">
                    <h3 style="margin: 0; flex: 1;">{{ dataset.name }}</h3>
                    <img
                        :src="'./docs/assets/images/' + dataset.name + '.png'"
                        :alt="dataset.name"
                        @error="onImageError"
                        class="top-right-thumb"
                        style="width: 80px; height: 80px; object-fit: contain; border-radius: 8px; margin-left: 5rem;"
                    />
                    <button
                        @click="$emit('close')"
                        class="close-button"
                        style="position: absolute;top: -4rem;right: -2.3rem;background: transparent;border: none;font-size: 2rem;color: #888;cursor: pointer;z-index: 2;"
                        aria-label="Close"
                        title="Close"
                    >&times;</button>
                </div>

                <!-- Action Buttons and Modality Icons -->
                <div class="modal-buttons">
                    <a v-if="dataset.publication && dataset.publication !== 'N/A'" :href="dataset.publication" target="_blank" rel="noopener noreferrer" class="action-button">
                        <i class="fas fa-link"></i> Publication
                    </a>
                    <a :href="dataset.link" target="_blank" rel="noopener noreferrer" class="action-button">
                        <i class="fas fa-globe"></i> Website
                    </a>
                    <div style="display: flex; gap: 0.7rem; align-items: center; margin-top: 0.5rem;">
                        <div
                            v-for="mod in activeModalities"
                            :key="mod.key"
                            style="position: relative; display: inline-block;"
                        >
                            <img
                                :src="mod.icon"
                                :alt="mod.label"
                                :title="mod.label"
                                style="height: 32px; cursor: pointer;"
                                @mouseenter="hoveredModality = mod.label"
                                @mouseleave="hoveredModality = null"
                            />
                            <span
                                v-if="hoveredModality === mod.label"
                                class="modality-tooltip"
                            >{{ mod.label }}</span>
                        </div>
                    </div>
                </div>

                <!-- Modal Content: Two Column Layout -->
                <div class="columns-2">
                    <!-- Left Column: Dataset Information -->
                    <div>
                        <ul>
                            <li><strong>Abbreviation:</strong> {{ dataset.abbreviation || 'N/A' }}</li>
                            <li><strong>Description:</strong> <span style="word-wrap: break-word;">{{ dataset.description || 'N/A' }}</span></li>
                            <li><strong>Goal:</strong> <span style="word-wrap: break-word;">{{ dataset.goal || 'N/A' }}</span></li>
                            <li><strong>Nationality:</strong> {{ dataset.population || 'N/A' }}</li>
                            <li><strong>Condition:</strong> {{ dataset.pathology || 'N/A' }}</li>
                            <li><strong>Subjects:</strong> {{ dataset.subjects || 'N/A' }}</li>
                            <li><strong>Scans:</strong> {{ dataset.scans || 'N/A' }}</li>
                            <li>
                                <strong>Gender:</strong>
                                {{ dataset.males || 'N/A' }} males,
                                {{ dataset.females || 'N/A' }} females
                                <span v-if="dataset.genderRatio">({{ dataset.genderRatio }} M/F)</span>
                            </li>
                            <li v-if="hasCdrDistribution">
                                <strong>CDR Distribution:</strong>
                                <strong>0:</strong> {{ dataset.cdr0_0 || 'N/A' }},
                                <strong>0.5:</strong> {{ dataset.cdr0_5 || 'N/A' }},
                                <strong>1:</strong> {{ dataset.cdr1_0 || 'N/A' }},
                                <strong>2:</strong> {{ dataset.cdr2_0 || 'N/A' }},
                                <strong>3:</strong> {{ dataset.cdr3_0 || 'N/A' }}
                            </li>
                            <li><strong>Race:</strong> {{ dataset.race || 'N/A' }} || <strong>Ethnicity:</strong> {{ dataset.ethnicity || 'N/A' }}</li>
                            <li><strong>Dataset Type:</strong> {{ dataset.data || 'N/A' }}</li>
                            <li>
                                <strong>Age Stats:</strong><br>
                                Mean: {{ dataset.meanAge || 'N/A' }} | Median: {{ dataset.median || 'N/A' }} | Q25: {{ dataset.q25 || 'N/A' }} | Q75: {{ dataset.q75 || 'N/A' }}<br>
                                Range:
                                <span v-if="dataset.ageRange && dataset.ageRange !== 'N/A'">
                                    {{ dataset.ageRange }}
                                </span>
                                <span v-else>
                                    {{ dataset.minAge || 'N/A' }} &ndash; {{ dataset.maxAge || 'N/A' }}
                                </span>
                            </li>
                            <li><strong>Std Dev (Age):</strong> {{ dataset.stdDev || 'N/A' }}</li>
                            <li><strong>Number of Sites:</strong> {{ dataset.sites || 'N/A' }}</li>
                            <li><strong>Design:</strong> {{ dataset.design || 'N/A' }}</li>
                            <li><strong>Platform:</strong> {{ dataset.platform || 'N/A' }}</li>
                            <li><strong>Tip 1:</strong> {{ dataset.tip1 || 'N/A' }}</li>
                            <li><strong>Tip 2:</strong> {{ dataset.tip2 || 'N/A' }}</li>
                        </ul>
                    </div>

                    <!-- Right Column: Charts and Visualizations -->
                    <div class="chart-container">
                        <div style="text-align: right; margin-bottom: 0.5em;">
                            <strong>Launch Year:</strong> {{ dataset.launchyear || 'N/A' }}
                        </div>

                        <h4 style="margin-top: 0; text-align: center;">Age Distribution</h4>
                        <canvas id="ageChart" width="500" height="320"></canvas>

                        <h4 style="margin-top: 2rem; text-align: center;">Gender Distribution</h4>
                        <canvas id="genderChart" width="100" height="100"></canvas>
                    </div>
                </div>

                <!-- Research Article Cards -->
                <div style="margin-top: 2rem; display: flex; gap: 1.5rem;">
                    <div
                        v-for="(pub, idx) in publicationCards"
                        :key="idx"
                        class="explainable-publication-card"
                        @mouseenter="hoveredPubIdx = idx"
                        @mouseleave="hoveredPubIdx = null"
                    >
                        <a
                            :href="pub.link"
                            target="_blank"
                            rel="noopener noreferrer"
                            :class="{ active: hoveredPubIdx === idx }"
                        >
                            <i class="fas fa-link"></i>
                            <div style="flex: 1; position: relative;">
                                <div :class="['pub-title', { active: hoveredPubIdx === idx }]">
                                    {{ pub.title }}
                                </div>
                                <transition name="fade-expand">
                                    <div
                                        v-if="hoveredPubIdx === idx && pub.description && pub.description !== 'N/A'"
                                        class="pub-description"
                                    >
                                        {{ pub.description }}
                                    </div>
                                </transition>
                            </div>
                        </a>
                    </div>
                </div>

                <div>
                    <button @click="$emit('close')" class="close-button">Close</button>
                </div>
            </div>
        </div>
    `
};
