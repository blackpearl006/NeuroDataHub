/**
 * NeuroDataHub CLI showcase page component.
 *
 * Documents installation, common commands, and supported data repositories for
 * the companion Python package (`neurodatahub-cli`).
 */

import { copyToClipboard } from '../clipboard.js';

export const CliPage = {
    name: 'CliPage',
    methods: {
        copy(text, event) {
            copyToClipboard(text, event);
        }
    },
    template: `
        <div class="page-content">
            <div class="page-header">
                <h1><i class="fas fa-terminal"></i> NeuroDataHub CLI</h1>
                <p>A powerful command-line interface for downloading neuroimaging datasets with ease!</p>
            </div>

            <div class="cli-content">
                <!-- Hero Section -->
                <div class="cli-hero">
                    <div class="cli-hero-grid">
                        <div class="cli-hero-text">
                            <h2>🚀 Access 30+ Neuroimaging Datasets from Your Terminal</h2>
                            <p>NeuroDataHub CLI brings the power of our curated dataset collection to your command line. Download popular neuroimaging datasets from INDI, OpenNeuro, ReproBrainChart, and more with simple commands.</p>

                            <div class="cli-badges">
                                <img src="https://img.shields.io/pypi/v/neurodatahub-cli" alt="PyPI version">
                                <img src="https://img.shields.io/pypi/pyversions/neurodatahub-cli" alt="Python versions">
                                <img src="https://img.shields.io/pypi/dm/neurodatahub-cli" alt="Downloads">
                                <img src="https://img.shields.io/github/license/blackpearl006/neurodatahub-cli" alt="License">
                            </div>
                        </div>
                        <div class="cli-hero-demo">
                            <div class="terminal-window">
                                <div class="terminal-header">
                                    <div class="terminal-buttons">
                                        <span class="button red"></span>
                                        <span class="button yellow"></span>
                                        <span class="button green"></span>
                                    </div>
                                    <div class="terminal-title">Terminal</div>
                                </div>
                                <div class="terminal-body">
                                    <div class="terminal-line">
                                        <span class="prompt">$</span> pip install neurodatahub-cli
                                    </div>
                                    <div class="terminal-line">
                                        <span class="prompt">$</span> neurodatahub --list
                                    </div>
                                    <div class="terminal-line output">
                                        📊 Available Datasets (30+)
                                    </div>
                                    <div class="terminal-line">
                                        <span class="prompt">$</span> neurodatahub pull HBN ./data/HBN
                                    </div>
                                    <div class="terminal-line output">
                                        🚀 Downloading HBN dataset...
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Features Section -->
                <div class="cli-features">
                    <h3>✨ Key Features</h3>
                    <div class="features-grid">
                        <div class="feature-card">
                            <div class="feature-icon">🗂️</div>
                            <h4>30+ Datasets</h4>
                            <p>Access popular neuroimaging datasets from multiple sources including INDI, OpenNeuro, and ReproBrainChart</p>
                        </div>
                        <div class="feature-card">
                            <div class="feature-icon">🔍</div>
                            <h4>Smart Search</h4>
                            <p>Find datasets by name, description, category, or research focus with powerful filtering</p>
                        </div>
                        <div class="feature-card">
                            <div class="feature-icon">🚀</div>
                            <h4>Multiple Backends</h4>
                            <p>Supports AWS CLI, aria2c, DataLad, and more for optimal download performance</p>
                        </div>
                        <div class="feature-card">
                            <div class="feature-icon">🔐</div>
                            <h4>Authentication Support</h4>
                            <p>Handles various authentication workflows including interactive IDA-LONI processes</p>
                        </div>
                        <div class="feature-card">
                            <div class="feature-icon">📊</div>
                            <h4>Rich UI</h4>
                            <p>Beautiful tables, progress bars, and interactive prompts for enhanced user experience</p>
                        </div>
                        <div class="feature-card">
                            <div class="feature-icon">⚡</div>
                            <h4>Resume Support</h4>
                            <p>Interrupted downloads can be resumed, saving time and bandwidth</p>
                        </div>
                    </div>
                </div>

                <!-- Installation Section -->
                <div class="cli-installation">
                    <h3>🔧 Quick Installation</h3>
                    <div class="install-methods">
                        <div class="install-method">
                            <h4><i class="fab fa-python"></i> Via pip</h4>
                            <div class="code-block">
                                <code>pip install neurodatahub-cli</code>
                                <button class="copy-btn" @click="copy('pip install neurodatahub-cli', $event)" title="Copy to clipboard">
                                    <i class="fas fa-copy"></i>
                                </button>
                            </div>
                        </div>
                        <div class="install-method">
                            <h4><i class="fas fa-cube"></i> Via conda (coming soon)</h4>
                            <div class="code-block">
                                <code># conda install -c conda-forge neurodatahub-cli</code>
                                <button class="copy-btn" title="Copy to clipboard" disabled style="opacity: 0.5; cursor: not-allowed;">
                                    <i class="fas fa-copy"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Usage Examples Section -->
                <div class="cli-usage">
                    <h3>💻 Common Commands</h3>
                    <div class="usage-examples">
                        <div class="usage-category">
                            <h4>📋 List &amp; Search</h4>
                            <div class="command-list">
                                <div class="command-item">
                                    <div class="code-block">
                                        <code>neurodatahub --list</code>
                                        <button class="copy-btn" @click="copy('neurodatahub --list', $event)" title="Copy to clipboard">
                                            <i class="fas fa-copy"></i>
                                        </button>
                                    </div>
                                    <span class="command-desc">List all available datasets</span>
                                </div>
                                <div class="command-item">
                                    <div class="code-block">
                                        <code>neurodatahub search "brain development"</code>
                                        <button class="copy-btn" @click="copy('neurodatahub search &quot;brain development&quot;', $event)" title="Copy to clipboard">
                                            <i class="fas fa-copy"></i>
                                        </button>
                                    </div>
                                    <span class="command-desc">Search for specific datasets</span>
                                </div>
                            </div>
                        </div>

                        <div class="usage-category">
                            <h4>📥 Download</h4>
                            <div class="command-list">
                                <div class="command-item">
                                    <div class="code-block">
                                        <code>neurodatahub pull HBN --path ./data/HBN</code>
                                        <button class="copy-btn" @click="copy('neurodatahub pull HBN --path ./data/HBN', $event)" title="Copy to clipboard">
                                            <i class="fas fa-copy"></i>
                                        </button>
                                    </div>
                                    <span class="command-desc">Download a dataset to specified path</span>
                                </div>
                                <div class="command-item">
                                    <div class="code-block">
                                        <code>neurodatahub info HBN</code>
                                        <button class="copy-btn" @click="copy('neurodatahub info HBN', $event)" title="Copy to clipboard">
                                            <i class="fas fa-copy"></i>
                                        </button>
                                    </div>
                                    <span class="command-desc">Get detailed dataset information</span>
                                </div>
                            </div>
                        </div>

                        <div class="usage-category">
                            <h4>🔧 System</h4>
                            <div class="command-list">
                                <div class="command-item">
                                    <div class="code-block">
                                        <code>neurodatahub check</code>
                                        <button class="copy-btn" @click="copy('neurodatahub check', $event)" title="Copy to clipboard">
                                            <i class="fas fa-copy"></i>
                                        </button>
                                    </div>
                                    <span class="command-desc">Check system dependencies</span>
                                </div>
                                <div class="command-item">
                                    <div class="code-block">
                                        <code>neurodatahub --help</code>
                                        <button class="copy-btn" @click="copy('neurodatahub --help', $event)" title="Copy to clipboard">
                                            <i class="fas fa-copy"></i>
                                        </button>
                                    </div>
                                    <span class="command-desc">Show help and all available commands</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Dataset Categories -->
                <div class="cli-categories">
                    <h3>📂 Supported Dataset Categories</h3>
                    <div class="categories-grid">
                        <div class="category-card">
                            <h4><i class="fas fa-unlock"></i> INDI Datasets</h4>
                            <p><strong>No Authentication Required</strong></p>
                            <ul>
                                <li>HBN - Healthy Brain Network (2TB)</li>
                                <li>CORR - Consortium for Reliability (500GB)</li>
                                <li>ADHD200 - ADHD diagnosis (200GB)</li>
                                <li>NKI - Nathan Kline Institute (800GB)</li>
                            </ul>
                        </div>
                        <div class="category-card">
                            <h4><i class="fas fa-globe"></i> OpenNeuro</h4>
                            <p><strong>Open Platform Datasets</strong></p>
                            <ul>
                                <li>AOMIC - Amsterdam Open MRI Collection</li>
                                <li>Pixar - fMRI responses to movie clips</li>
                                <li>MPI - Max Planck Institute datasets</li>
                                <li>Dense sampling - High-resolution subjects</li>
                            </ul>
                        </div>
                        <div class="category-card">
                            <h4><i class="fas fa-database"></i> Independent</h4>
                            <p><strong>Direct Access Datasets</strong></p>
                            <ul>
                                <li>IXI - Imperial College brain MRI (12GB)</li>
                                <li>OASIS-1/2 - Aging studies</li>
                                <li>HCP - Human Connectome Project*</li>
                                <li>CamCAN - Cambridge aging study*</li>
                            </ul>
                            <small>* Requires authentication</small>
                        </div>
                        <div class="category-card">
                            <h4><i class="fas fa-lock"></i> IDA-LONI</h4>
                            <p><strong>Interactive Authentication</strong></p>
                            <ul>
                                <li>ADNI - Alzheimer's Disease Initiative</li>
                                <li>PPMI - Parkinson's Progression Markers</li>
                                <li>AIBL - Australian Imaging Biomarkers</li>
                                <li>MCSA - Mayo Clinic Study of Aging</li>
                            </ul>
                        </div>
                    </div>
                </div>

                <!-- Links Section -->
                <div class="cli-links">
                    <h3>🔗 Resources &amp; Links</h3>
                    <div class="links-grid">
                        <a href="https://pypi.org/project/neurodatahub-cli/" target="_blank" rel="noopener noreferrer" class="link-card">
                            <i class="fab fa-python"></i>
                            <h4>PyPI Package</h4>
                            <p>Official Python package repository</p>
                        </a>
                        <a href="https://github.com/blackpearl006/neurodatahub-cli" target="_blank" rel="noopener noreferrer" class="link-card">
                            <i class="fab fa-github"></i>
                            <h4>Source Code</h4>
                            <p>GitHub repository and documentation</p>
                        </a>
                        <a href="https://github.com/blackpearl006/neurodatahub-cli/issues" target="_blank" rel="noopener noreferrer" class="link-card">
                            <i class="fas fa-bug"></i>
                            <h4>Report Issues</h4>
                            <p>Bug reports and feature requests</p>
                        </a>
                        <a href="https://github.com/blackpearl006/neurodatahub-cli/discussions" target="_blank" rel="noopener noreferrer" class="link-card">
                            <i class="fas fa-comments"></i>
                            <h4>Discussions</h4>
                            <p>Community support and questions</p>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    `
};
