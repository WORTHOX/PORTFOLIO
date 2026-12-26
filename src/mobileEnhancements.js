import { sendPortfolioMessage } from './utils/sendPortfolioMessage';

function enhanceDocuments(root) {
    const dialog = root.querySelector('dialog');
    if (!dialog) return;
    let trigger;
    root.addEventListener('click', event => {
        const button = event.target.closest('[data-document-title]');
        if (!button) return;
        trigger = button;
        const title = button.dataset.documentTitle;
        const url = button.dataset.documentUrl;
        dialog.innerHTML = `<div class="mobile-document-body">
          <div class="mobile-document-header">
            <h2 id="document-title"></h2>
            <div class="mobile-document-controls"></div>
            <button type="button" data-document-close autofocus>Close</button>
          </div>
          <div class="mobile-document-content"></div>
        </div>`;
        dialog.querySelector('h2').textContent = title;
        const body = dialog.querySelector('.mobile-document-content');
        if (url) {
            const link = document.createElement('a');
            link.href = url;
            link.download = 'Sumit_Prasad_Resume.pdf';
            link.textContent = 'Download PDF';
            dialog.querySelector('.mobile-document-controls').append(link);
            const frame = document.createElement('iframe');
            frame.title = 'Resume viewer';
            frame.src = url;
            body.append(frame);
        } else {
            const description = document.createElement('p');
            description.textContent = 'This document is kept private to protect personal information. You can request verification directly.';
            const link = document.createElement('a');
            link.href = 'mailto:sumitprasad.work@gmail.com?subject=' + encodeURIComponent('Verification request: ' + title);
            link.textContent = 'Request verification';
            body.append(description, link);
        }
        dialog.querySelector('[data-document-close]').addEventListener('click', () => dialog.close());
        dialog.showModal();
    });
    dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
    dialog.addEventListener('close', () => {
        dialog.querySelector('iframe')?.remove();
        trigger?.focus();
    });
}

function enhanceContact(root) {
    const form = root.querySelector('[data-contact-form]');
    if (!form) return;
    const submit = form.querySelector('[type="submit"]');
    const label = submit.innerHTML;
    const status = document.createElement('p');
    status.className = 'mobile-form-status';
    status.hidden = true;
    form.insertBefore(status, submit.closest('div'));
    form.addEventListener('input', () => { status.hidden = true; });
    form.addEventListener('submit', async event => {
        event.preventDefault();
        if (submit.disabled) return;
        submit.disabled = true;
        submit.textContent = 'Sending…';
        status.hidden = true;
        try {
            await sendPortfolioMessage(Object.fromEntries(new FormData(form)));
            status.setAttribute('role', 'status');
            status.textContent = "Your message has been sent successfully! I'll get back to you soon.";
            form.reset();
        } catch {
            status.setAttribute('role', 'alert');
            status.textContent = 'Failed to send message. Please try again or email sumitprasad.work@gmail.com directly.';
        } finally {
            status.hidden = false;
            submit.disabled = false;
            submit.innerHTML = label;
        }
    });
}

function enhanceGallery(root) {
    const galleries = [...root.querySelectorAll('[data-gallery-images]')];
    if (!galleries.length) return;
    const visible = new Set();
    const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
        for (const entry of entries) {
            if (entry.isIntersecting) visible.add(entry.target);
            else visible.delete(entry.target);
        }
    }, { threshold: 0.5 }) : null;
    const advance = new Map();
    for (const panel of galleries) {
        const files = JSON.parse(panel.dataset.galleryImages);
        const image = panel.querySelector('img');
        if (!image || files.length < 2) continue;
        let current = 0;
        const button = document.createElement('button');
        button.className = 'mobile-gallery-next';
        button.type = 'button';
        button.textContent = 'Next image →';
        button.setAttribute('aria-label', 'Next image: ' + image.alt);
        const next = () => {
            current = (current + 1) % files.length;
            image.src = files[current];
            button.setAttribute('aria-label', `Next image: ${image.alt} (${current + 1} of ${files.length})`);
        };
        panel.append(button);
        button.addEventListener('click', next);
        advance.set(panel, next);
        observer?.observe(panel);
    }
    // Pause off-screen and respect reduced motion. The manual controls always work.
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setInterval(() => {
            if (document.hidden) return;
            const panel = [...visible][0];
            if (panel) advance.get(panel)?.();
        }, 10000);
    }
}

export function enhanceMobileDetail(root) {
    const header = root.querySelector('.mobile-detail-header');
    let lastY = scrollY;
    window.addEventListener('scroll', () => {
        root.classList.add('is-exploring');
        if (matchMedia('(min-width: 768px) and (pointer: fine)').matches) {
            header?.classList.toggle('is-hidden', scrollY > 60 && scrollY > lastY);
        }
        lastY = scrollY;
    }, { passive: true });
    enhanceDocuments(root);
    enhanceContact(root);
    enhanceGallery(root);
}
