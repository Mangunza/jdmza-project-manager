import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";

import useAuth from "./userAuth";

interface GuestRouteProps {
    children: ReactNode;
}

export default function GuestRoute({
    children,
}: GuestRouteProps) {

    const { user } = useAuth();

    if (user) {
        return <Navigate to="/" replace />;
    }

    return <>{children}</>;
}