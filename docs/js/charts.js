/**
 * Chart.js rendering helpers for the dataset detail modal.
 *
 * Encapsulates age histogram and sex distribution pie chart creation so
 * chart configuration stays decoupled from Vue state management.
 */

import { APP_CONFIG } from './config.js';

/**
 * Render an age distribution bar chart on the given canvas element.
 *
 * @param {HTMLCanvasElement|null} canvas Target canvas element.
 * @param {{ labels: string[], data: number[] }} ageData Age histogram buckets and counts.
 * @returns {object|null} Chart.js instance.
 */
export function createAgeChart(canvas, { labels, data }) {
    if (!canvas || typeof window.Chart === 'undefined') return null;

    const ctx = canvas.getContext('2d');
    return new window.Chart(ctx, {
        type: 'bar',
        data: {
            labels,
            datasets: [{
                label: 'Number of Subjects',
                data,
                backgroundColor: APP_CONFIG.CHART_COLORS.PRIMARY,
                borderRadius: 4
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { display: false },
                title: { display: false },
                tooltip: {
                    backgroundColor: APP_CONFIG.CHART_COLORS.PRIMARY,
                    titleColor: '#fff',
                    bodyColor: '#fff',
                    borderColor: '#818cf8',
                    borderWidth: 1,
                    padding: 12,
                    cornerRadius: 8
                }
            },
            scales: {
                x: {
                    title: {
                        display: true,
                        text: 'Age (years)',
                        color: '#3730a3',
                        font: { weight: 'bold', size: 15 }
                    },
                    ticks: { color: '#334155', font: { size: 13 } },
                    grid: { color: APP_CONFIG.CHART_COLORS.BACKGROUND }
                },
                y: {
                    title: {
                        display: true,
                        text: 'Count',
                        color: '#3730a3',
                        font: { weight: 'bold', size: 15 }
                    },
                    ticks: { color: '#334155', font: { size: 13 } },
                    grid: { color: APP_CONFIG.CHART_COLORS.BACKGROUND },
                    beginAtZero: true
                }
            }
        }
    });
}

/**
 * Render a sex distribution pie chart on the given canvas element.
 *
 * @param {HTMLCanvasElement|null} canvas Target canvas element.
 * @param {{ male: number, female: number }} sexData Aggregate counts by sex.
 * @returns {object|null} Chart.js instance.
 */
export function createGenderChart(canvas, { male, female }) {
    if (!canvas || typeof window.Chart === 'undefined') return null;

    const ctx = canvas.getContext('2d');
    return new window.Chart(ctx, {
        type: 'pie',
        data: {
            labels: ['Male', 'Female'],
            datasets: [{
                data: [male, female],
                backgroundColor: [
                    APP_CONFIG.CHART_COLORS.MALE,
                    APP_CONFIG.CHART_COLORS.FEMALE
                ],
                borderColor: '#fff',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: true,
                    position: 'bottom',
                    labels: {
                        color: '#334155',
                        font: { size: 15 }
                    }
                },
                title: { display: false },
                tooltip: {
                    backgroundColor: '#374151',
                    titleColor: '#fff',
                    bodyColor: '#fff',
                    padding: 12,
                    cornerRadius: 8
                }
            }
        }
    });
}
