/**
 * Data fetching and parsing utilities for NeuroDataHub catalog files.
 *
 * Caching & Data Governance Policy:
 * - All catalog TSV/CSV fetches use `{ cache: 'no-store' }` so users always
 *   receive up-to-date metadata, registration links, and DUA notices instead of
 *   stale browser-cached copies.
 * - Dataset metadata is kept strictly in memory for the current page session
 *   (never persisted to localStorage, sessionStorage, or IndexedDB).
 */

export const Utils = {
    /** Safely parse a float value with fixed decimal precision. */
    parseFloat(value, fallback = 'N/A', decimals = 2) {
        const parsed = Number.parseFloat(value);
        return Number.isNaN(parsed) ? fallback : parsed.toFixed(decimals);
    },

    /** Safely parse an integer value with fallback. */
    parseInt(value, fallback = 'N/A') {
        const parsed = Number.parseInt(value, 10);
        return Number.isNaN(parsed) ? fallback : parsed.toString();
    },

    /** Trim a string value, returning a fallback if empty or missing. */
    cleanString(value, fallback = 'N/A') {
        return value?.trim() || fallback;
    },

    /** Convert a binary TSV flag ('1' / '0') to numeric 1 or 0. */
    binaryToNumber(value) {
        return value?.trim() === '1' ? 1 : 0;
    },

    /** Return true when a URL/link string is non-empty and not 'N/A'. */
    isValidLink(link) {
        return Boolean(link && link !== 'N/A' && link.trim() !== '');
    }
};

/**
 * Fetch a plain-text catalog file without storing it in the browser HTTP cache.
 *
 * @param {string} url Relative or absolute path to the TSV/CSV asset.
 * @returns {Promise<string>} Raw UTF-8 text content.
 */
export async function fetchNoCache(url) {
    const response = await fetch(url, {
        cache: 'no-store',
        headers: {
            'Cache-Control': 'no-cache'
        }
    });

    if (!response.ok) {
        throw new Error(`Failed to fetch ${url}: ${response.status} ${response.statusText}`);
    }

    return response.text();
}

/**
 * Parse a single tab-separated row from `docs/assets/data_updated.tsv`.
 * Schema is documented in `docs/assets/data_updated.json`.
 *
 * @param {string} row Raw TSV line.
 * @returns {object|null} Normalized dataset object, or null if malformed.
 */
export function parseDatasetRow(row) {
    const columns = row.split('\t');

    if (columns.length < 47) {
        console.warn('Skipping malformed TSV row — insufficient columns:', columns.length);
        return null;
    }

    try {
        const [
            DATASET, ABBREVIATION, SITES, SUBJECT, SCANS, MALES, FEMALES,
            MINAGE, MAXAGE, MEANAGE, STD, MEDIAN, Q25, Q75,
            CDR0_0, CDR0_5, CDR1_0, CDR2_0, CDR3_0, RACE, ETHNICITY,
            PATHOLOGY, LINK, DESCRIPTION, POPULATION, DATA, DESIGN,
            PUBLICATION, RESEARCH_ARTICLE_1_LINK, RESEARCH_ARTICLE_1_TITLE,
            RESEARCH_ARTICLE_1_DESCRIPTION, RESEARCH_ARTICLE_2_LINK,
            RESEARCH_ARTICLE_2_TITLE, RESEARCH_ARTICLE_2_DESCRIPTION,
            PLATFORM, TIP1, TIP2, ANAT, RS_FMRI, T_FMRI, DWI, EEG, PET,
            COGNITIVE, BEHAVIOURAL, GENETICS, FLUID_BIOMARKERS, OTHERS,
            DRAWBACK, GOAL, LAUNCHYEAR, REGISTER
        ] = columns;

        return {
            // Basic Information
            name: Utils.cleanString(DATASET, 'Unknown'),
            abbreviation: Utils.cleanString(ABBREVIATION),
            description: Utils.cleanString(DESCRIPTION),
            goal: Utils.cleanString(GOAL),

            // Study Design
            sites: Utils.cleanString(SITES),
            subjects: Utils.cleanString(SUBJECT),
            scans: Utils.cleanString(SCANS),
            design: Utils.cleanString(DESIGN),
            platform: Utils.cleanString(PLATFORM),
            launchyear: Utils.cleanString(LAUNCHYEAR),

            // Demographics
            males: Utils.cleanString(MALES),
            females: Utils.cleanString(FEMALES),
            population: Utils.cleanString(POPULATION),
            race: Utils.cleanString(RACE),
            ethnicity: Utils.cleanString(ETHNICITY),

            // Age Statistics
            minAge: Utils.parseInt(MINAGE),
            maxAge: Utils.parseInt(MAXAGE),
            meanAge: Utils.parseFloat(MEANAGE),
            stdDev: Utils.parseFloat(STD),
            median: Utils.parseFloat(MEDIAN),
            q25: Utils.parseFloat(Q25),
            q75: Utils.parseFloat(Q75),

            // Clinical Data
            pathology: Utils.cleanString(PATHOLOGY),
            cdr0_0: Utils.cleanString(CDR0_0),
            cdr0_5: Utils.cleanString(CDR0_5),
            cdr1_0: Utils.cleanString(CDR1_0),
            cdr2_0: Utils.cleanString(CDR2_0),
            cdr3_0: Utils.cleanString(CDR3_0),

            // Access, DUA & Links
            data: Utils.cleanString(DATA),
            link: Utils.cleanString(LINK),
            publication: Utils.cleanString(PUBLICATION),
            register: Utils.cleanString(REGISTER),

            // Research Articles
            researchArticle1Link: Utils.cleanString(RESEARCH_ARTICLE_1_LINK),
            researchArticle1Title: Utils.cleanString(RESEARCH_ARTICLE_1_TITLE),
            researchArticle1Description: Utils.cleanString(RESEARCH_ARTICLE_1_DESCRIPTION),
            researchArticle2Link: Utils.cleanString(RESEARCH_ARTICLE_2_LINK),
            researchArticle2Title: Utils.cleanString(RESEARCH_ARTICLE_2_TITLE),
            researchArticle2Description: Utils.cleanString(RESEARCH_ARTICLE_2_DESCRIPTION),

            // Tips & Limitations
            tip1: Utils.cleanString(TIP1),
            tip2: Utils.cleanString(TIP2),
            drawback: Utils.cleanString(DRAWBACK),
            others: Utils.cleanString(OTHERS),

            // Modalities (Binary flags)
            anat: Utils.binaryToNumber(ANAT),
            rs_fmri: Utils.binaryToNumber(RS_FMRI),
            t_fmri: Utils.binaryToNumber(T_FMRI),
            dwi: Utils.binaryToNumber(DWI),
            eeg: Utils.binaryToNumber(EEG),
            pet: Utils.binaryToNumber(PET),
            cognitive: Utils.binaryToNumber(COGNITIVE),
            behavioural: Utils.binaryToNumber(BEHAVIOURAL),
            genetics: Utils.binaryToNumber(GENETICS),
            fluid_biomarkers: Utils.binaryToNumber(FLUID_BIOMARKERS),

            // Transient UI State
            hovered: false
        };
    } catch (error) {
        const datasetName = columns[0] || 'Unknown';
        console.error(`Error parsing dataset "${datasetName}":`, error);
        return null;
    }
}

/**
 * Parse the full `data_updated.tsv` document into dataset objects.
 *
 * @param {string} data Raw TSV text.
 * @returns {Array<object>} Parsed dataset entries.
 */
export function parseDatasetTSV(data) {
    return data
        .split('\n')
        .slice(1) // Skip header row
        .map(row => row.trim())
        .filter(row => row.length > 0)
        .map(parseDatasetRow)
        .filter(dataset => dataset !== null);
}

/**
 * Parse pre-aggregated age and sex counts from `demographics_summary.csv`.
 * Returns a lookup map: `{ [datasetName]: { age: { labels, data }, sex: { male, female } } }`.
 *
 * @param {string} text Raw CSV text.
 * @returns {Record<string, object>}
 */
export function parseDemographicsCSV(text) {
    const summary = {};

    text.split('\n').slice(1).forEach(row => {
        const [dataset, chart, label, count] = row.trim().split(',');
        if (!dataset) return;

        const entry = summary[dataset] || (summary[dataset] = {});
        if (chart === 'age') {
            entry.age = entry.age || { labels: [], data: [] };
            entry.age.labels.push(label);
            entry.age.data.push(Number(count));
        } else if (chart === 'sex') {
            entry.sex = entry.sex || { male: 0, female: 0 };
            entry.sex[label.toLowerCase()] = Number(count);
        }
    });

    return summary;
}

/**
 * Parse a single CSV line, respecting RFC 4180 quoted fields and escaped quotes.
 *
 * @param {string} line Raw CSV row.
 * @returns {Array<string>}
 */
export function parseCSVLine(line) {
    const fields = [];
    let current = '';
    let inQuotes = false;

    for (let i = 0; i < line.length; i++) {
        const char = line[i];
        const nextChar = line[i + 1];

        if (char === '"' && !inQuotes) {
            inQuotes = true;
        } else if (char === '"' && inQuotes) {
            if (nextChar === '"') {
                current += '"';
                i++;
            } else {
                inQuotes = false;
            }
        } else if (char === ',' && !inQuotes) {
            fields.push(current.trim());
            current = '';
        } else {
            current += char;
        }
    }

    fields.push(current.trim());
    return fields;
}

/**
 * Parse dataset recommendations from `goto2.csv` for the Dataset Helper page.
 *
 * @param {string} csvData Raw CSV text.
 * @returns {Array<object>}
 */
export function parseRecommendationsCSV(csvData) {
    const lines = csvData.split('\n').filter(line => line.trim());
    if (lines.length <= 1) return [];

    return lines
        .slice(1)
        .map(line => {
            const fields = parseCSVLine(line);
            if (fields.length < 8) return null;

            return {
                pathology: fields[0] || 'N/A',
                dataset: fields[1] || 'N/A',
                link: fields[2] || '',
                reason1: fields[3] || 'N/A',
                reason2: fields[4] || 'N/A',
                reason3: fields[5] || 'N/A',
                caution: fields[6] || 'N/A',
                about: fields[7] || 'N/A'
            };
        })
        .filter(item => item !== null);
}
