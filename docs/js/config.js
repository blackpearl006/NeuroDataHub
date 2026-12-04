/**
 * Application configuration and shared constants for NeuroDataHub.
 *
 * Centralizes catalog file paths, chart colors, age slider bounds, and the
 * modality icon registry so components and parsers stay in sync.
 */

export const APP_CONFIG = {
    // Primary BIDS-style catalog TSV (paired with docs/assets/data_updated.json sidecar)
    DATA_FILE_PATH: './docs/assets/data_updated.tsv',
    // Pre-aggregated age histogram and sex counts (never subject-level PHI/PII)
    SUMMARY_PATH: './docs/assets/demographics_summary.csv',
    // Curated pathology-to-dataset recommendations for the Dataset Helper page
    RECOMMENDATIONS_PATH: './docs/assets/goto2.csv',
    // Fallback image (also used intentionally by FCON1000)
    DEFAULT_IMAGE: './docs/assets/images/indi.png',
    AGE_RANGE: {
        MIN: 0,
        MAX: 105,
        DEFAULT: [0, 105]
    },
    CHART_COLORS: {
        PRIMARY: '#6366f1',
        MALE: '#60a5fa',
        FEMALE: '#f472b6',
        BACKGROUND: '#e0e7ef'
    }
};

/**
 * Declarative modality icon registry for the dataset detail modal.
 * Each key corresponds to a binary (0/1) flag on parsed dataset objects.
 */
export const MODALITIES = [
    { key: 'anat', label: 'Anatomical MRI', icon: './docs/assets/images/logos/anat.png' },
    { key: 'rs_fmri', label: 'Resting-state fMRI', icon: './docs/assets/images/logos/rs_fmri.png' },
    { key: 't_fmri', label: 'Task fMRI', icon: './docs/assets/images/logos/t_fmri.png' },
    { key: 'dwi', label: 'Diffusion MRI', icon: './docs/assets/images/logos/dwi.png' },
    { key: 'eeg', label: 'EEG', icon: './docs/assets/images/logos/eeg.png' },
    { key: 'pet', label: 'PET', icon: './docs/assets/images/logos/pet.png' },
    { key: 'cognitive', label: 'Cognitive', icon: './docs/assets/images/logos/cognitive.png' },
    { key: 'behavioural', label: 'Behavioural', icon: './docs/assets/images/logos/behavioural.png' },
    { key: 'genetics', label: 'Genetics', icon: './docs/assets/images/logos/genetics.png' },
    { key: 'fluid_biomarkers', label: 'Fluid Biomarkers', icon: './docs/assets/images/logos/fluid.png' }
];
