import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";

import useAuth from "./userAuth";

interface RequireRoleProps {
    children: ReactNode;
    allowedRoles?: string[];
}

export default function RequireRole({
    children,
    allowedRoles = [],
}: RequireRoleProps) {

    const { user } = useAuth();

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    if (
        allowedRoles.length > 0 &&
        !allowedRoles.includes(user.role)
    ) {
        return <Navigate to="/unauthorized" replace />;
    }

    return <>{children}</>;
}