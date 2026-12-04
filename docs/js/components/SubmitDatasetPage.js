/**
 * Submit a Dataset page component.
 *
 * Provides the embedded Google Form plus alternative GitHub Issue and email
 * submission paths for proposing new public neuroimaging datasets.
 */

export const SubmitDatasetPage = {
    name: 'SubmitDatasetPage',
    template: `
        <div class="page-content">
            <div class="page-header">
                <h1><i class="fas fa-plus-circle"></i> Submit a Dataset</h1>
                <p>Help expand our database by submitting additional neuroimaging datasets for the community.</p>
            </div>

            <div class="submission-options">
                <!-- Option 1: Google Form Embed (Recommended) -->
                <div class="submission-method">
                    <div class="method-header">
                        <h3><i class="fab fa-google"></i> Submit via Google Form</h3>
                        <span class="badge recommended">Recommended</span>
                    </div>
                    <p>Use our Google Form for the best experience. Your submission will be automatically saved and processed.</p>

                    <div class="form-embed-container">
                        <iframe
                            src="https://docs.google.com/forms/d/e/1FAIpQLSctJ25P_Mtfg1TcnTGO7T5nFJGomrXig9Z3XpoAc42pv503iQ/viewform?usp=header"
                            width="100%"
                            height="1200"
                            frameborder="0"
                            marginheight="0"
                            marginwidth="0"
                            class="google-form-embed"
                            title="Dataset Submission Form">
                            Loading Google Form...
                        </iframe>
                    </div>

                    <div class="form-instructions">
                        <h4>Instructions:</h4>
                        <ol>
                            <li>Fill out the form above with your dataset information</li>
                            <li>All required fields must be completed</li>
                            <li>Click "Submit" at the bottom of the form</li>
                            <li>You'll receive a confirmation once submitted</li>
                        </ol>
                    </div>
                </div>

                <!-- Option 2: Alternative Methods -->
                <div class="submission-alternatives">
                    <h3><i class="fas fa-envelope"></i> Alternative Submission Methods</h3>
                    <div class="alt-methods">
                        <div class="alt-method">
                            <i class="fas fa-external-link-alt"></i>
                            <div>
                                <h4>Open in New Tab</h4>
                                <p>Prefer to use the form in a separate window?</p>
                                <a href="https://docs.google.com/forms/d/e/1FAIpQLSctJ25P_Mtfg1TcnTGO7T5nFJGomrXig9Z3XpoAc42pv503iQ/viewform?usp=header"
                                   target="_blank"
                                   rel="noopener noreferrer"
                                   class="btn-secondary">
                                    <i class="fas fa-external-link-alt"></i> Open Google Form
                                </a>
                            </div>
                        </div>

                        <div class="alt-method">
                            <i class="fab fa-github"></i>
                            <div>
                                <h4>GitHub Issues</h4>
                                <p>Submit via GitHub Issues for transparency and discussion</p>
                                <a href="https://github.com/blackpearl006/NeuroDataHub/issues/new?template=dataset_request.yml"
                                   target="_blank"
                                   rel="noopener noreferrer"
                                   class="btn-secondary">
                                    <i class="fab fa-github"></i> Create GitHub Issue
                                </a>
                            </div>
                        </div>

                        <div class="alt-method">
                            <i class="fas fa-envelope"></i>
                            <div>
                                <h4>Email Submission</h4>
                                <p>Send us an email with your dataset details</p>
                                <a href="mailto:reachninadaithal@gmail.com?subject=Dataset Submission - [Dataset Name]&body=Please include:%0A%0A1. Pathology/Component:%0A2. Dataset Name:%0A3. Dataset Link:%0A4. Three key reasons why this dataset is valuable:%0A5. Important cautions/limitations:%0A6. About the condition/disease:"
                                   class="btn-secondary">
                                    <i class="fas fa-envelope"></i> Send Email
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `
};
