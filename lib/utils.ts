export function shuffle<T>(items: T[])
{
    const result = [...items];
    for (let i = 0; i < items.length; i++)
    {
        const j = Math.floor(Math.random() * items.length);
        [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
}