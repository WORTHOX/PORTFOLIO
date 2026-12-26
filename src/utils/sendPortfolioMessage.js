export async function sendPortfolioMessage(fields) {
    const response = await fetch('https://formsubmit.co/ajax/sumitprasad.work@gmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
            name: fields.name,
            email: fields.email,
            organization: fields.organization,
            project_type: fields.serviceNeed,
            message: fields.message,
            _subject: `New Portfolio Message from ${fields.name}`,
            _template: 'table',
        }),
    });
    const result = await response.json();
    if (!response.ok || (result.success !== true && result.success !== 'true')) {
        throw new Error('Form submission failed');
    }
}
