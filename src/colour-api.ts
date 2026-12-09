export async function getColours(count: number): Promise<string[]> {
    try {
        const response = await fetch(`https://random-flat-colors.vercel.app/api/random?count=${count}`);

        if (!response.ok) throw new Error(`HTTP error: ${response.status}`);

        const data: { colors: string[] } = await response.json();
        return data.colors;
    } catch (err) {
        console.error(`Failed to fetch colours: ${err}`);
        return [];
    }
}