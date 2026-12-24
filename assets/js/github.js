// Busca os repositórios públicos do GitHub.
// Em produção usa /api/github (cache na Vercel, sem limite de requisições por visitante).
// Localmente (Live Server) cai direto na API pública do GitHub.
import { PROFILE, GITHUB_EXCLUDE } from './data.js';

function normalize(r) {
    return {
        name: r.name,
        description: r.description || '',
        language: r.language || null,
        stars: r.stargazers_count ?? r.stars ?? 0,
        forks: r.forks_count ?? r.forks ?? 0,
        url: r.html_url ?? r.url ?? null,
        owner: r.owner?.login ?? r.owner ?? PROFILE.github,
        homepage: r.homepage || null,
        pushedAt: r.pushed_at ?? r.pushedAt,
        fork: !!r.fork,
        archived: !!r.archived,
        private: !!r.private,
        topics: r.topics || []
    };
}

// Repositórios com o topic "portfolio" no GitHub viram destaque automaticamente
export const FEATURE_TOPICS = ['portfolio', 'portfolio-featured', 'destaque'];
export const isFeaturedRepo = r => r.topics.some(t => FEATURE_TOPICS.includes(t.toLowerCase()));

let cache = null;

export async function fetchRepos() {
    if (cache) return cache;
    let list = null;
    try {
        const res = await fetch('/api/github', { headers: { Accept: 'application/json' } });
        if (res.ok && (res.headers.get('content-type') || '').includes('json')) list = await res.json();
    } catch { /* sem backend local */ }

    if (!Array.isArray(list)) {
        const res = await fetch(`https://api.github.com/users/${PROFILE.github}/repos?per_page=100&sort=pushed&type=owner`);
        if (!res.ok) throw new Error('GitHub API ' + res.status);
        list = await res.json();
    }

    cache = list
        .map(normalize)
        .filter(r => !GITHUB_EXCLUDE.includes(r.name))
        .sort((a, b) => new Date(b.pushedAt) - new Date(a.pushedAt));
    return cache;
}
