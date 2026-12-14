// run script once DOM content is loaded
document.addEventListener('DOMContentLoaded', function() {
    function main() {
        async function summary() {
            const result = await getWikipediaSummary("Numerology");
            document.querySelector('#wikipedia_summary').innerHTML = await result;
        }
        summary();
        // fetch contents of Wikipedia page using API
        async function getWikipediaSummary(title) {
            const url =
                `https://en.wikipedia.org/w/api.php?action=query&titles=${title}&prop=extracts&format=json&origin=*`; // &exintro=true&exlimit=2
            try {
                const response = await fetch(url);
                if (!response.ok) {
                    throw new Error(`Response status: ${response.status}`);
                }
                const json = await response.json();
                const page_data = json.query.pages;
                const page_id = JSON.stringify(Object.keys(page_data)).replace("[", "")
                    .replace("]", "").replaceAll('"', '');
                const description = Object.values(json.query.pages[page_id]);
                return description[3];
            } catch (error) {
                console.error(error.message);
            }
        }
    }
    main();
});
