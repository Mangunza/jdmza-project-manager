import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";

import useAuth from "./userAuth";

interface RequireAuthProps {
    children: ReactNode;
}

export default function RequireAuth({
    children,
}: RequireAuthProps) {

    const { user } = useAuth();

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    return <>{children}</>;
}