import favicons from "@anolilab/unplugin-favicons/runtime";
import type { Handle } from "@sveltejs/kit/hooks";

export const handle: Handle = async ({ event, resolve }) => {
    const response = await resolve(event, {
        transformPageChunk: ({ html }) => html.replace("</head>", `${favicons.metadata}</head>`),
    });

    return response;
};
