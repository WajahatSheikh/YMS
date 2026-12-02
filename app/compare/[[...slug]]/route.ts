// /compare/* was a comparison page that no longer exists (removed: the site does
// not publish pages that name or compare other agencies). Search engines still
// have it indexed, so answer 410 Gone, which tells them the removal is on
// purpose and drops the URL faster than a plain 404.

const gone = () =>
    new Response("Gone", {
        status: 410,
        headers: { "Content-Type": "text/plain; charset=utf-8", "X-Robots-Tag": "noindex, nofollow", "Cache-Control": "public, max-age=3600" }
    });

export const GET = gone;
export const HEAD = gone;
