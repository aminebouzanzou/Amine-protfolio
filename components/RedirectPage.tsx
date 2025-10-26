
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Content } from '../types';

interface RedirectPageProps {
    content: Content;
}

const RedirectPage: React.FC<RedirectPageProps> = ({ content }) => {
    const { slug } = useParams<{ slug: string }>();
    const [status, setStatus] = useState('Redirecting...');

    useEffect(() => {
        if (content && slug) {
            const link = content.links.find(l => l.slug === slug);
            if (link) {
                setStatus(`Redirecting to ${link.title}...`);
                window.location.href = link.url;
            } else {
                setStatus(`Link with slug "${slug}" not found.`);
            }
        }
    }, [content, slug]);

    return (
        <div className="bg-gradient-main min-h-screen flex flex-col items-center justify-center text-center p-4">
            <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-[var(--accent)] mb-8"></div>
            <h1 className="text-2xl font-bold mb-2">Amine — Void Studio</h1>
            <p className="text-lg text-[var(--text-sub)]">{status}</p>
        </div>
    );
};

export default RedirectPage;
