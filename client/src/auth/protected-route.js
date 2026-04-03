import { withAuthenticationRequired } from "@auth0/auth0-react";
import Loading from "../components/Loading";

const ProtectedRoute = ({ component: Component }) => {
    const WrappedComponent = withAuthenticationRequired(Component, {
        onRedirecting: () => <Loading />,
    });
    return <WrappedComponent />;
};

export default ProtectedRoute;