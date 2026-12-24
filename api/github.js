// GET /api/github  ->  repositórios do João, com cache na CDN da Vercel (1h).
//
// Sem GITHUB_TOKEN: só os repositórios públicos que são dele.
// Com GITHUB_TOKEN (token "fine-grained" só de leitura): também os públicos em que ele é
//   colaborador ou membro de organização (ex.: projetos em grupo na conta de um colega).
// GITHUB_INCLUDE_PRIVATE=true: mostra também os privados (sem link para o código).
const USER = 'JoaoMouraS';

async function gh(url, headers) {
    const out = [];
    for (let page = 1; page <= 5; page++) {
        const r = await fetch(`${url}${url.includes('?') ? '&' : '?'}per_page=100&page=${page}`, { headers });
        if (!r.ok) throw new Error('GitHub ' + r.status);
        const batch = await r.json();
        out.push(...batch);
        if (batch.length < 100) break;
    }
    return out;
}

export default async function handler(req, res) {
    try {
        const token = process.env.GITHUB_TOKEN;
        const includePrivate = process.env.GITHUB_INCLUDE_PRIVATE === 'true';
        const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'portfolio-site' };
        if (token) headers.Authorization = `Bearer ${token}`;

        let repos = token
            ? await gh('https://api.github.com/user/repos?affiliation=owner,collaborator,organization_member&visibility=all&sort=pushed', headers)
            : await gh(`https://api.github.com/users/${USER}/repos?type=owner&sort=pushed`, headers);

        if (!includePrivate) repos = repos.filter(x => !x.private);

        const slim = repos.map(x => ({
            name: x.name,
            owner: x.owner?.login,
            description: x.description,
            language: x.language,
            stars: x.stargazers_count,
            forks: x.forks_count,
            url: x.private ? null : x.html_url,
            homepage: x.homepage,
            pushedAt: x.pushed_at,
            fork: x.fork,
            archived: x.archived,
            private: x.private,
            topics: x.topics || []
        }));

        res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400');
        return res.status(200).json(slim);
    } catch (e) {
        console.error(e);
        return res.status(502).json({ error: 'Falha ao consultar o GitHub' });
    }
}
