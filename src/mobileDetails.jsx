import { renderToStaticMarkup } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import HomeInfo from './pages/info/HomeInfo';
import WorksInfo from './pages/info/WorksInfo';
import ProjectsInfo from './pages/info/ProjectsInfo';
import InterestsInfo from './pages/info/InterestsInfo';
import ContactUsLanding from './pages/landing/ContactUsLanding';
import { mobileSections } from './mobileLanding';

const pages = {
    '/home/info': HomeInfo,
    '/works/info': WorksInfo,
    '/projects/info': ProjectsInfo,
    '/interests/info': InterestsInfo,
    '/contact': ContactUsLanding,
};

export function renderMobileDetail(path) {
    const Page = pages[path];
    const parent = path === '/home/info' || path === '/contact' ? '/' : path.replace('/info', '');
    const section = mobileSections[parent];
    return renderToStaticMarkup(
        <StaticRouter location={path}>
            <div className="mobile-detail-shell compact-app antialiased text-white bg-black min-h-screen" data-mobile-detail={path}
                 style={{ '--section-accent': section.accent, '--section-gradient': section.gradient }}>
                <header className="mobile-detail-header">
                    <a href="/" className="mobile-wordmark" aria-label="Sumit Prasad — home">SUMIT PRASAD</a>
                    <a href={path === '/contact' ? parent : parent + '?return=1'} className="detail-return"><span className="detail-return-label">Return to</span><span className="detail-return-name">{section.nav}</span></a>
                    {path !== '/contact' && <a href="/contact" className="mobile-contact">Contact <span className="detail-contact-us">Us</span> <span aria-hidden="true">→</span></a>}
                </header>
                <Page />
            </div>
        </StaticRouter>
    );
}
