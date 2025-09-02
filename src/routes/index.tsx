import { createFileRoute } from "@tanstack/react-router";
import Clientcomp from "~/components/client-comp";

export const Route = createFileRoute("/")({
    component: Home,
});

function Home() {
    console.log("kuch");

    return (
        <div className="p-2">
            main
            <Clientcomp />
        </div>
    );
}
