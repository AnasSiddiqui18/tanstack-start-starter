/// <reference types="vite/client" />
import { createRootRoute } from "@tanstack/react-router";
import { Scripts } from "@tanstack/react-router";
import * as React from "react";

export const Route = createRootRoute({
    shellComponent: RootDocument,
});

function RootDocument({ children }: { children: React.ReactNode }) {
    return (
        <html>
            <body>
                {children}
                <Scripts />
            </body>
        </html>
    );
}
