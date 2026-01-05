import React from "react";

import { Form, useRouteLoaderData } from "react-router";

type FormProps = React.ComponentProps<typeof Form> & {
    redirectTo?: string;
    form?: React.ComponentType<FormProps>;
};

export function CustomForm({
    redirectTo,
    children,
    form: Component = Form,
    ...props
}: FormProps) {
    const { csrf } = useRouteLoaderData("root");

    return (
        <Component {...props} className="some classes">
            {/* content here */}
            {children}
            <input hidden name="csrf" value={csrf} />
        </Component>
    );
}