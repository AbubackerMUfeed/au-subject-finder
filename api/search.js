export default async function handler(req, res) {
  const { q, regulation, university } = req.query;
  if (!q) return res.status(400).json({ error: 'Missing search query' });

  const searchQuery = `${q} ${university || 'Anna University'} ${regulation || 'Regulation 2021'} notes question paper pdf`;

  try {
    const response = await fetch('https://api.tavily.com/search', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.TAVILY_API_KEY}`,
      },
      body: JSON.stringify({
        query: searchQuery,
        search_depth: 'basic', // 1 credit per search
        max_results: 10,
        include_domains: [
          'enggtree.com',
          'brainkart.com',
          'annaunivpapers.in',
          'padeepz.net',
          'tnquestionbank.com',
          'technicalsymposium.com'
        ]
      }),
    });

    const data = await response.json();
    return res.status(200).json(data.results || []);
  } catch (err) {
    return res.status(500).json({ error: 'Search failed' });
  }
}
