const sites = [
    {id: 6, name: "Deegavapi Raja Maha Viharaya"},
    {id: 11, name: "Abhayagiri Vihāra"},
    {id: 12, name: "Jetavanaramaya"},
    {id: 13, name: "Mirisawetiya Vihara"},
    {id: 14, name: "Thuparamaya"},
    {id: 15, name: "Sela Cetiya"},
    {id: 16, name: "Kiri Vehera"}
];

const sleep = ms => new Promise(r => setTimeout(r, ms));

async function fetchImages() {
    const results = [];
    for (const site of sites) {
        try {
            const res = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(site.name)}`, {
                headers: { 'User-Agent': 'solosmasthana-agent/1.0' }
            });
            if (res.ok) {
                const data = await res.json();
                const img = data.originalimage ? data.originalimage.source : '';
                results.push(`{ id: ${site.id}, img: "${img}" }`);
                console.log(`Fetched ${site.name}: ${img}`);
            } else {
                console.log(`Failed ${site.name} - ${res.status}`);
            }
        } catch(e) {
            console.log(`Error ${site.name}`);
        }
        await sleep(1000);
    }
    console.log(results.join(',\n'));
}

fetchImages();
