export function shuffle<T>(items: T[]): T[]
{
    const result = [...items];
    for (let i = 0; i < items.length; i++)
    {
        const j = Math.floor(Math.random() * items.length);
        [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
}

export function clean(value: unknown, max: number, keepNewlines = false): string
{
    if (typeof value !== "string") return "";

    const stripped = keepNewlines
        ? value.replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, "")
        : value.replace(/[\u0000-\u001F\u007F]/g, "");
    const normalised = keepNewlines ? stripped : stripped.replace(/\s+/g, " ");
    return normalised.trim().slice(0, max);
}

export function clientIP(request: Request): string
{
    const forwarded = request.headers.get("x-forwarded-for");
    if (forwarded) return forwarded.split(",")[0].trim();
    return request.headers.get("x-real-ip") ?? "unknown";
}

export function hasValidOrigin(request: Request): boolean
{
    const origin = request.headers.get("origin");
    if (!origin) return true;

    let originHost: string;
    try { originHost = new URL(origin).host; }
    catch { return false; }

    const expected = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
    if (!expected) return false;
    
    return originHost === expected.split(",")[0].trim();
}

export class Bucket
{
    count: number;
    resetTime: number;
    constructor(count: number, resetTime: number)
    {
        this.count = count;
        this.resetTime = resetTime;
    }
}

export class RateLimiter
{
    protected window_length_ms: number;
    protected window_max_requests: number;
    protected max_ips: number;
    protected buckets: Map<string, Bucket>; //Maps each client IP to a bucket

    constructor(window_length_ms: number, window_max_requests: number, max_ips: number)
    {
        this.window_length_ms = window_length_ms;
        this.window_max_requests = window_max_requests;
        this.max_ips = max_ips;
        this.buckets = new Map<string, Bucket>();
    }

    rateLimited(request: Request): boolean
    {
        const ip: string = clientIP(request);
        const now = Date.now();
        const bucket = this.buckets.get(ip);

        if (!bucket || now >= bucket.resetTime)
        {
            if (this.buckets.size >= this.max_ips)
            {
                const oldest = this.buckets.keys().next().value;
                if (oldest) this.buckets.delete(oldest);
            }
            this.buckets.set(ip, new Bucket(1, now + this.window_length_ms));
            return false;
        }

        if (bucket.count >= this.window_max_requests) return true;

        bucket.count += 1;
        return false;
    }
}

