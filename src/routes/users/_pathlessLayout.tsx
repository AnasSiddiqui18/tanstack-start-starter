import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/users/_pathlessLayout")({
    component: Home,
});

function Home() {
    return (
        <div className="p-2">
            shared
            <Outlet />
        </div>
    );
}
