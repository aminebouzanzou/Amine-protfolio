
import React, { useState, useMemo } from 'react';
import { Content, LinkItem } from '../types';
import ParticleBackground from './common/ParticleBackground';

// Smaller, self-contained components within HomePage
const Header: React.FC<{ accentColor: string }> = ({ accentColor }) => {
    const [menuOpen, setMenuOpen] = useState(false);
    const navLinks = [
        { name: 'Works', href: '#works' },
        { name: 'Links', href: '#links' },
        { name: 'About', href: '#about' },
        { name: 'Contact', href: '#contact' },
    ];
    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-[var(--bg-top)]/80 backdrop-blur-md">
            <div className="max-w-[var(--max-width)] mx-auto px-6 lg:px-12 flex items-center justify-between h-16">
                <a href="#" className="text-xl font-bold tracking-wider" style={{ color: accentColor }}>Amine</a>
                <nav className="hidden md:flex items-center space-x-8">
                    {navLinks.map(link => (
                        <a key={link.name} href={link.href} className="text-sm font-medium text-[var(--text-sub)] hover:text-[var(--text-main)] transition-colors">{link.name}</a>
                    ))}
                </nav>
                <div className="md:hidden">
                    <button onClick={() => setMenuOpen(!menuOpen)} className="p-2 rounded-md focus:outline-none focus:ring-2" style={{ borderColor: accentColor }}>
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={!menuOpen ? "M4 6h16M4 12h16m-7 6h7" : "M6 18L18 6M6 6l12 12"}></path></svg>
                    </button>
                </div>
            </div>
            {menuOpen && (
                <div className="md:hidden bg-[var(--panel)] pb-4">
                    <nav className="flex flex-col items-center space-y-4">
                        {navLinks.map(link => (
                            <a key={link.name} href={link.href} onClick={() => setMenuOpen(false)} className="text-lg font-medium text-[var(--text-sub)] hover:text-[var(--text-main)] transition-colors">{link.name}</a>
                        ))}
                    </nav>
                </div>
            )}
        </header>
    );
};

const Hero: React.FC<{ theme: Content['theme'] }> = ({ theme }) => {
    return (
        <section id="home" className="min-h-screen flex items-center justify-center text-center relative pt-16">
            <div className="max-w-4xl mx-auto px-6 z-10">
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-black mb-4 animate-fade-in-down" style={{ fontFamily: theme.fontFamily }}>{theme.heroTitle}</h1>
                <p className="text-lg md:text-xl text-[var(--text-sub)] mb-8 animate-fade-in-up">{theme.heroSubtitle}</p>
                <a href="#links" className="inline-block bg-transparent text-[var(--accent)] py-3 px-8 rounded-full border text-lg font-semibold transition-all duration-300 motion-safe:hover:bg-[var(--accent)] motion-safe:hover:text-[var(--bg-top)] motion-safe:hover:shadow-[0_0_20px_var(--accent)]" style={{ borderColor: 'var(--accent)' }}>
                    Explore my work
                </a>
            </div>
             {theme.heroObject && (
                <div className="absolute bottom-10 right-10 w-32 h-32 lg:w-48 lg:h-48 opacity-20 motion-safe:animate-spin-slow pointer-events-none">
                    <div className="w-full h-full border-[1px] border-[var(--accent)] rounded-full"></div>
                    <div className="absolute top-1/2 left-1/2 w-1/2 h-1/2 border-[1px] border-[var(--accent2)] rounded-full -translate-x-1/2 -translate-y-1/2"></div>
                </div>
            )}
        </section>
    );
};

const FeaturedWorks: React.FC<{ links: LinkItem[] }> = ({ links }) => {
    const featuredLinks = links.filter(link => link.isFeatured && link.visible);
    if(featuredLinks.length === 0) return null;

    return (
        <section id="works" className="py-20 md:py-28">
            <div className="max-w-[var(--max-width)] mx-auto px-6 lg:px-12">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Featured Works</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {featuredLinks.map(link => (
                        <a key={link.id} href={link.url} target={link.open_in_new_tab ? '_blank' : '_self'} rel="noopener noreferrer" className="block card p-0 overflow-hidden group card-focus-ring rounded-lg">
                            <div className="aspect-video bg-gray-800 overflow-hidden">
                                <img src={link.logo} alt={`${link.title} logo`} className="w-full h-full object-cover transition-transform duration-300 motion-safe:group-hover:scale-105" />
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-bold mb-1 text-[var(--text-main)]">{link.title}</h3>
                                <p className="text-[var(--text-sub)]">{link.subtitle}</p>
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
};

const LinkCard: React.FC<{ link: LinkItem }> = ({ link }) => (
    <a href={link.url} target={link.open_in_new_tab ? '_blank' : '_self'} rel="noopener noreferrer" className="card flex items-center p-4 gap-4 rounded-lg card-focus-ring">
        <img src={link.logo} alt={`${link.title} logo`} className="w-12 h-12 rounded-md object-cover flex-shrink-0" />
        <div className="flex-grow">
            <h3 className="font-bold text-[var(--text-main)]">{link.title}</h3>
            <p className="text-sm text-[var(--text-sub)]">{link.subtitle}</p>
        </div>
        <svg className="w-5 h-5 text-[var(--text-sub)] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
    </a>
);


const LinksGrid: React.FC<{ links: LinkItem[]; accentColor: string }> = ({ links, accentColor }) => {
    const sections = useMemo(() => ['All', ...new Set(links.map(l => l.section))], [links]);
    const [activeSection, setActiveSection] = useState('All');

    const filteredLinks = useMemo(() =>
        (activeSection === 'All' ? links : links.filter(l => l.section === activeSection))
        .filter(l => l.visible)
        .sort((a, b) => a.order - b.order),
    [links, activeSection]);
    
    return (
        <section id="links" className="py-20 md:py-28 bg-[var(--panel)]/50">
            <div className="max-w-[var(--max-width)] mx-auto px-6 lg:px-12">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Links & Socials</h2>
                <div className="sticky top-16 bg-[var(--panel)]/80 backdrop-blur-md z-20 py-4 mb-8 -mx-6 px-6 overflow-x-auto">
                    <div className="flex justify-center space-x-2 md:space-x-4 whitespace-nowrap">
                        {sections.map(section => (
                            <button
                                key={section}
                                onClick={() => setActiveSection(section)}
                                className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors duration-200 ${activeSection === section ? 'text-[var(--bg-top)]' : 'text-[var(--text-sub)] hover:text-[var(--text-main)] hover:bg-white/10'}`}
                                style={{ backgroundColor: activeSection === section ? accentColor : 'transparent' }}
                            >
                                {section}
                            </button>
                        ))}
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredLinks.length > 0 ? (
                        filteredLinks.map(link => <LinkCard key={link.id} link={link} />)
                    ) : (
                        <p className="col-span-full text-center text-[var(--text-sub)]">No links found for this section.</p>
                    )}
                </div>
            </div>
        </section>
    );
};

const About: React.FC<{ text: string }> = ({ text }) => {
    return (
        <section id="about" className="py-20 md:py-28">
            <div className="max-w-3xl mx-auto px-6 lg:px-12 text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-8">About Me</h2>
                <p className="text-lg text-[var(--text-sub)] leading-relaxed whitespace-pre-wrap">{text}</p>
            </div>
        </section>
    );
};

const Contact: React.FC<{ email: string; accentColor: string; }> = ({ email, accentColor }) => {
    return (
        <section id="contact" className="py-20 md:py-28 bg-[var(--panel)]/50">
             <div className="max-w-3xl mx-auto px-6 lg:px-12 text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Get In Touch</h2>
                <p className="text-lg text-[var(--text-sub)] mb-8">Have a project in mind or just want to say hello? I'd love to hear from you.</p>
                <a href={`mailto:${email}`} className="inline-block bg-transparent text-[var(--accent)] py-3 px-8 rounded-full border text-lg font-semibold transition-all duration-300 motion-safe:hover:bg-[var(--accent)] motion-safe:hover:text-[var(--bg-top)] motion-safe:hover:shadow-[0_0_20px_var(--accent)]" style={{ borderColor: accentColor }}>
                    {email}
                </a>
             </div>
        </section>
    );
};


const Footer: React.FC<{ isAdmin: boolean; onDebug: () => void; }> = ({ isAdmin, onDebug }) => {
    const currentYear = new Date().getFullYear();
    return (
        <footer className="py-8 bg-black/20">
            <div className="max-w-[var(--max-width)] mx-auto px-6 lg:px-12 text-center text-sm text-[var(--text-sub)]">
                <p>&copy; {currentYear} Amine — All rights reserved.</p>
                {isAdmin && (
                    <button onClick={onDebug} className="mt-4 text-xs text-[var(--accent2)] opacity-50 hover:opacity-100">Debug Info</button>
                )}
            </div>
        </footer>
    );
};

interface HomePageProps {
    content: Content;
    isAdmin: boolean;
}

const HomePage: React.FC<HomePageProps> = ({ content, isAdmin }) => {
    const { theme, links } = content;

    const handleDebug = () => {
        console.log("--- DEBUG INFO ---");
        console.log("Current Content Object:", content);
        console.log("localStorage Content:", localStorage.getItem('amine_void_content'));
        alert("Debug info printed to console.");
    };
    
    // Dynamically set CSS variables from theme
    React.useEffect(() => {
        const root = document.documentElement;
        root.style.setProperty('--accent', theme.accentColor);
        document.body.style.fontFamily = theme.fontFamily;
    }, [theme]);


    return (
        <div className="bg-gradient-main min-h-screen relative">
            {theme.particles && <ParticleBackground />}
            <Header accentColor={theme.accentColor} />
            <main className="relative z-10">
                <Hero theme={theme} />
                <FeaturedWorks links={links} />
                <LinksGrid links={links} accentColor={theme.accentColor}/>
                <About text={theme.aboutText} />
                <Contact email={theme.contactEmail} accentColor={theme.accentColor} />
            </main>
            <Footer isAdmin={isAdmin} onDebug={handleDebug} />
        </div>
    );
};

export default HomePage;
